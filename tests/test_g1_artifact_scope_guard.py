#!/usr/bin/env python3
"""Run the actual export step with a fake docker binary; never access a network."""
import os
from pathlib import Path
import re
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
WORKFLOW = ROOT / ".github/workflows/g1-supabase-artifact-recovery.yml"
FIXTURE_URI = "postgresql://postgres.yivkqyjdeouxnwtwfekc:fixture_only@aws-0-sa-east-1.pooler.supabase.com:5432/postgres"


class ScopeGuardTests(unittest.TestCase):
    def test_scope_and_failure_paths(self):
        src = WORKFLOW.read_text()
        step = src.split('- name: "Exportar SQL consistente e conferir escopo gerenciado"', 1)[1]
        step = step.split('        run: |\n', 1)[1].split('\n      - name:', 1)[0]
        script = "\n".join(line[10:] for line in step.splitlines())
        self.assertIn("auth_managed_rows=0_at_pre_and_postcheck", script)
        for label, before, after, expected, dumps in [
            ("empty", "0|0|0|0|0|0|0", "0|0|0|0|0|0|0", 0, 1),
            ("users", "3|3|0|0|0|0|0", "", 23, 0),
            ("identity", "0|1|0|0|0|0|0", "", 23, 0),
            ("session", "0|0|1|0|0|0|0", "", 23, 0),
            ("refresh", "0|0|0|1|0|0|0", "", 23, 0),
            ("mfa", "0|0|0|0|1|0|0", "", 23, 0),
            ("flow", "0|0|0|0|0|1|0", "", 23, 0),
            ("storage", "0|0|0|0|0|0|1", "", 23, 0),
            ("bad", "0", "", 23, 0),
            ("error", "FAIL", "", 24, 0),
            ("late_user", "0|0|0|0|0|0|0", "1|1|0|0|0|0|0", 23, 1),
            ("late_error", "0|0|0|0|0|0|0", "FAIL", 24, 1),
        ]:
            with self.subTest(label=label), tempfile.TemporaryDirectory() as temp:
                root = Path(temp)
                docker = root / "docker"
                docker.write_text("""#!/bin/bash
set -eu
if [[ " $* " == *" psql "* ]]; then
  if [[ -f "$RUNNER_TEMP/seen" ]]; then value="$AFTER"; else value="$BEFORE"; touch "$RUNNER_TEMP/seen"; fi
  [[ "$value" != FAIL ]] || exit 1
  printf '%s\\n' "$value"
elif [[ " $* " == *" pg_dump "* ]]; then
  echo dump >> "$RUNNER_TEMP/dumps"
  for arg in "$@"; do
    if [[ "$arg" == *:/work ]]; then printf '%s\\n' 'synthetic SQL' > "${arg%:/work}/supabase-testes.sql"; fi
  done
else
  exit 99
fi
""")
                docker.chmod(0o700)
                output = root / "output"
                env = {**os.environ, "PATH": f"{root}:{os.environ['PATH']}", "RUNNER_TEMP": temp,
                       "GITHUB_OUTPUT": str(output), "G1_SUPABASE_DB_URL": FIXTURE_URI,
                       "BEFORE": before, "AFTER": after}
                result = subprocess.run(["bash", "-c", script], cwd=ROOT, env=env, capture_output=True, text=True)
                self.assertEqual(result.returncode, expected, result.stderr)
                count = len((root / "dumps").read_text().splitlines()) if (root / "dumps").exists() else 0
                self.assertEqual(count, dumps)
                paths = list(root.glob("g1-artifact.*"))
                if expected == 0:
                    self.assertEqual(len(paths), 1)
                    self.assertTrue((paths[0] / "manifest.txt").is_file())
                else:
                    self.assertEqual(paths, [], "partial plaintext must be cleaned")


    def test_wrong_project_or_tls_never_reaches_docker(self):
        src = WORKFLOW.read_text()
        step = src.split('- name: "Exportar SQL consistente e conferir escopo gerenciado"', 1)[1]
        step = step.split('        run: |\n', 1)[1].split('\n      - name:', 1)[0]
        script = "\n".join(line[10:] for line in step.splitlines())
        for uri in ("", FIXTURE_URI.replace("yivkqyjdeouxnwtwfekc", "wrongproject"),
                    FIXTURE_URI.replace("pooler.supabase.com", "example.invalid"),
                    FIXTURE_URI.replace(":5432", ":6543"),
                    FIXTURE_URI + "?sslmode=disable"):
            with self.subTest(uri=uri), tempfile.TemporaryDirectory() as temp:
                root = Path(temp)
                docker = root / "docker"
                docker.write_text('#!/bin/bash\ntouch "$RUNNER_TEMP/docker-called"\nexit 99\n')
                docker.chmod(0o700)
                env = {**os.environ, "PATH": f"{root}:{os.environ['PATH']}",
                       "RUNNER_TEMP": temp, "GITHUB_OUTPUT": str(root / "output"),
                       "G1_SUPABASE_DB_URL": uri}
                result = subprocess.run(["bash", "-c", script], cwd=ROOT, env=env,
                                        capture_output=True, text=True)
                self.assertEqual(result.returncode, 2)
                self.assertIn("G1_DB_URI_STATIC=REJECTED", result.stderr)
                self.assertNotIn("fixture_only", result.stdout + result.stderr)
                self.assertFalse((root / "docker-called").exists())
                self.assertFalse(list(root.glob("g1-artifact.*")))


if __name__ == "__main__":
    unittest.main()
