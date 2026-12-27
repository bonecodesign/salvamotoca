// Full HTTP test on disposable Supabase Native only. Never use hosted credentials.
import assert from 'node:assert/strict';
import {randomUUID,randomBytes,createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const root=resolve(process.argv[3]||'.');
const fixture=JSON.parse(readFileSync(process.argv[2],'utf8'));
assert.equal(process.env.F1_NATIVE_FIXTURE_ONLY,'yes');
assert.equal(fixture.runtime,'native');
const e=fixture.env;
const api=new URL(e.API_URL),db=new URL(e.DB_URL);
assert.equal(api.protocol,'http:');assert.equal(api.hostname,'127.0.0.1');
assert.equal(db.hostname,'127.0.0.1');assert.equal(db.pathname,'/postgres');
assert.ok(api.port&&db.port&&api.port!==db.port);
assert.match(e.PUBLISHABLE_KEY,/^sb_publishable_/);
assert.ok(e.SERVICE_ROLE_KEY);
const origin=api.origin;
const env={PATH:process.env.PATH,PGHOST:db.hostname,PGPORT:db.port,PGDATABASE:'postgres',PGUSER:decodeURIComponent(db.username),PGPASSWORD:decodeURIComponent(db.password),PGCONNECT_TIMEOUT:'5',PGSSLMODE:'disable'};
function sql(s){return execFileSync('psql',['-X','-qAt','-v','ON_ERROR_STOP=1'],{env,input:s,stdio:['pipe','pipe','pipe']}).toString().trim()}
const uuid=()=>randomUUID();
const png=readFileSync(resolve(root,'scripts/f1-work-storage-e2e.mjs'),'utf8').match(/const JPG = Buffer\.from\(\s*"([^"]+)"/)?.[1];
assert.ok(png);const jpg=Buffer.from(png,'base64');
let checks=0,step='initial';
function pass(label){checks++;console.log('PASS '+label)}
async function call(path,{method='GET',jwt,key=e.PUBLISHABLE_KEY,body,contentType,extra={}}={}){
 const u=new URL(path,origin);
 assert.equal(u.origin,origin);
 const headers={apikey:key,...extra};
 if(jwt)headers.Authorization='Bearer '+jwt;
 if(contentType)headers['Content-Type']=contentType;
 return fetch(u,{method,headers,body,redirect:'manual',signal:AbortSignal.timeout(20000)});
}
async function ok(label,op){step=label;const r=await op();assert.ok(r.ok,label+' HTTP '+r.status);pass(label);return r}
async function deny(label,op){step=label;const r=await op();assert.ok(r.status>=400&&r.status<500,label+' HTTP '+r.status);pass(label);return r}
async function createActor(label){
 const email='f1-'+uuid()+'@example.invalid',password=randomBytes(24).toString('hex');
 const admin=await ok('local auth admin '+label,()=>call('/auth/v1/admin/users',{method:'POST',jwt:e.SERVICE_ROLE_KEY,key:e.SERVICE_ROLE_KEY,contentType:'application/json',body:JSON.stringify({email,password,email_confirm:true})}));
 const u=await admin.json();
 assert.match(u.id,/^[0-9a-f-]{36}$/);
 return {id:u.id,email,password};
}
async function loginActor(actor,label){
 const login=await ok('restored local JWT '+label,()=>call('/auth/v1/token?grant_type=password',{method:'POST',contentType:'application/json',body:JSON.stringify({email:actor.email,password:actor.password})}));
 const a=await login.json();
 assert.ok(a.user.id===actor.id&&typeof a.access_token==='string'&&a.access_token.length>0,'restored identity mismatch');
 return {id:actor.id,jwt:a.access_token};
}
// ONLY synthetic native fixture accounts. The dump lives in process memory,
// never in logs, a GitHub artifact, the repository or a hosted database.
async function recoverSyntheticAuth(){
 assert.equal(process.env.GITHUB_ACTIONS,'true');
 assert.equal(process.env.F1_NATIVE_FIXTURE_ONLY,'yes');
 assert.equal(fixture.runtime,'native');
 assert.equal(api.hostname,'127.0.0.1');assert.equal(db.hostname,'127.0.0.1');
 const accounts=[];
 for(const label of ['A','B','C'])accounts.push(await createActor(label));
 assert.equal(new Set(accounts.map(a=>a.id)).size,3);
 const inventory=()=>sql('select (select count(*) from auth.users), (select count(*) from auth.identities), (select count(*) from auth.sessions), (select count(*) from auth.refresh_tokens), (select count(*) from storage.objects)');
 assert.equal(inventory(),'3|3|0|0|0');
 step='synthetic auth data dump';
 // PG17 native client; host networking is used only to reach the loopback fixture.
 // Do not inherit ambient credentials or forward the service_role key.
 const args=['run','--rm','--network','host','-e','PGHOST','-e','PGPORT','-e','PGDATABASE','-e','PGUSER','-e','PGPASSWORD','-e','PGCONNECT_TIMEOUT','-e','PGSSLMODE','postgres:17'];
 const run=(cmd,input)=>execFileSync('docker',[...args.slice(0,2),'-i',...args.slice(2),...cmd],{env,input,stdio:['pipe','pipe','pipe'],timeout:90000,maxBuffer:8*1024*1024});
 const dump=run(['pg_dump','--data-only','--no-owner','--no-privileges','--table=auth.users','--table=auth.identities']);
 try{
  assert.ok(dump.length>0,'synthetic auth dump empty');
  pass('synthetic Auth users and identities exported in memory');
  for(const actor of accounts)await ok('local fixture user removed',()=>call('/auth/v1/admin/users/'+actor.id,{method:'DELETE',jwt:e.SERVICE_ROLE_KEY,key:e.SERVICE_ROLE_KEY}));
  assert.equal(inventory(),'0|0|0|0|0');
  pass('native fixture Auth empty before restore');
  step='restore synthetic auth data into existing native schema';
  run(['psql','-X','-q','-1','-v','ON_ERROR_STOP=1'],dump);
  assert.equal(inventory(),'3|3|0|0|0');
  pass('three Auth users and identities restored');
  await deny('wrong password after restore rejected',()=>call('/auth/v1/token?grant_type=password',{method:'POST',contentType:'application/json',body:JSON.stringify({email:accounts[0].email,password:randomBytes(24).toString('hex')})}));
  const actors=[];
  for(let i=0;i<accounts.length;i++)actors.push(await loginActor(accounts[i],['A','B','C'][i]));
  assert.equal(new Set(actors.map(a=>a.id)).size,3);
  pass('original three identities authenticate after restore');
  return actors;
 }finally{dump.fill(0)}
}
const signBody=JSON.stringify({expiresIn:20});
function signedPath(v){
 const p=v.signedURL||v.signedUrl;assert.equal(typeof p,'string');
 // Storage API returns a relative /object/sign/... or an absolute local URL.
 const raw=p.startsWith('/object/sign/')?'/storage/v1'+p:p;
 const u=new URL(raw,origin);assert.equal(u.origin,origin);
 assert.ok(u.pathname.startsWith('/storage/v1/object/sign/request-photos/'));
 return u.pathname+u.search;
}
// SM-L04: compare non-sensitive hosted catalog fingerprints against the native
// recovery candidate. This is a diagnostic, not permission to restore real data.
// No hosted URL, account row, secret, dump or token is accessed by this check.
function compareManagedRecoveryCatalog(){
 const expected=[
  ['auth.identities',9,'72c0149b470a4c4bc4a4d914441c0447',3,'025453d4fd61621f0c2f78aaae711cb1'],
  ['auth.users',35,'8eacd88ce6f9fb6953ac96a615cf5d3c',3,'ee8c295c753802ff3cbbc0e754afd178'],
  ['storage.buckets',14,'54e5006ee7a9c8a25ae355939207436f',6,'e837dd26a2c4a14e575896fcec7dc3aa'],
  ['storage.objects',15,'7f01c1e11ccad1fae89863c5a5c47912',2,'ab1346efa8a0cc315dc9a7c90753f204']
 ];
 const catalogQuery=`WITH targets AS (SELECT c.oid,n.nspname||'.'||c.relname AS relation FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE (n.nspname,c.relname) IN (('auth','users'),('auth','identities'),('storage','buckets'),('storage','objects'))), columns AS (SELECT t.relation,jsonb_agg(jsonb_build_array(a.attname,format_type(a.atttypid,a.atttypmod),a.attnotnull,a.attidentity::text,a.attgenerated::text) ORDER BY a.attname) AS signature FROM targets t JOIN pg_attribute a ON a.attrelid=t.oid WHERE a.attnum>0 AND NOT a.attisdropped GROUP BY t.relation), constraints AS (SELECT t.relation,jsonb_agg(jsonb_build_array(c.contype::text,pg_get_constraintdef(c.oid,false)) ORDER BY c.contype,pg_get_constraintdef(c.oid,false)) AS signature FROM targets t JOIN pg_constraint c ON c.conrelid=t.oid GROUP BY t.relation) SELECT c.relation,jsonb_array_length(c.signature) AS column_count,md5(c.signature::text) AS column_signature,jsonb_array_length(coalesce(k.signature,'[]'::jsonb)) AS constraint_count,md5(coalesce(k.signature,'[]'::jsonb)::text) AS constraint_signature FROM columns c LEFT JOIN constraints k USING(relation) ORDER BY c.relation;`;
 const historyQuery=`SELECT current_setting('server_version_num')::int / 10000 AS postgres_major, (SELECT count(*) FROM auth.schema_migrations) AS auth_migrations, (SELECT md5(coalesce(string_agg(version::text,',' ORDER BY version::text),'')) FROM auth.schema_migrations) AS auth_history_digest, (SELECT count(*) FROM storage.migrations) AS storage_migrations, (SELECT md5(coalesce(string_agg(id::text||':'||name,',' ORDER BY id),'')) FROM storage.migrations) AS storage_history_digest;`;
 // psql -tA returns pipe-separated rows; compare only fixed catalog fields.
 const actual=new Map(sql(catalogQuery).split('\n').map(line=>{const row=line.split('|');return [row[0],row];}));
 let all=true;
 for(const [name,cols,colHash,cons,conHash] of expected){
  const row=actual.get(name);
  const columnsMatch=!!row && row[1]===String(cols) && row[2]===colHash;
  const constraintsMatch=!!row && row[3]===String(cons) && row[4]===conHash;
  all=all&&columnsMatch&&constraintsMatch;
  console.log('SM_L04 '+name+' columns='+ (columnsMatch?'MATCH':'DIFFERENT')+' constraints='+ (constraintsMatch?'MATCH':'DIFFERENT')+' local_columns='+ (row&&/^[0-9]+$/.test(row[1])?row[1]:'UNKNOWN')+' local_constraints='+ (row&&/^[0-9]+$/.test(row[3])?row[3]:'UNKNOWN'));
 }
 const h=sql(historyQuery).split('|');
 const pg=h[0]==='17';
 const auth=h[1]==='85'&&h[2]==='51324869565611e2ba24a66affb4fddd';
 // PR #219 proved the historical 82-migration runtime. This candidate must match
 const storageHistorical=h[3]==='82'&&h[4]==='7e1744d0bddade92fb91ce75921b7d1c';
 const storage=h[3]==='84'&&h[4]==='4c374196c8ba2df8d3ff35e96103b137';
 console.log('SM_L04_STORAGE_HISTORY_13DEC='+ (storageHistorical?'HISTORICAL_MATCH':'NOT_HISTORICAL'));
 console.log('SM_L04 postgres_major='+ (pg?'MATCH':'DIFFERENT')+' auth_history='+ (auth?'MATCH':'DIFFERENT')+' storage_history='+ (storage?'MATCH':'DIFFERENT')+' local_auth_migrations='+ (/^[0-9]+$/.test(h[1])?h[1]:'UNKNOWN')+' local_storage_migrations='+ (/^[0-9]+$/.test(h[3])?h[3]:'UNKNOWN'));
 console.log('SM_L04_MANAGED_CATALOG='+ (all&&pg&&auth&&storage?'SELECTED_FINGERPRINTS_MATCH':'DIFFERENCES_REQUIRE_REVIEW'));
 // Identify whether the discrepancy is precisely the final hosted migration.
 // Baselines omit only the named latest entry, without modifying either database.
 const authPrefix=h[1]==='84'&&h[2]==='89b5e505220d565bc38e8092af7b6c0f';
 const storagePrefix=h[3]==='81'&&h[4]==='28a0165b04725c753731efbce3efae11';
 console.log('SM_L04_AUTH_HISTORY_MINUS_20261116120000='+ (authPrefix?'MATCH':'DIFFERENT'));
 console.log('SM_L04_STORAGE_HISTORY_MINUS_81='+ (storagePrefix?'MATCH':'DIFFERENT'));
 // The 82/83 delta changes path helpers and RLS, not user records. Check purely synthetic input.
 const helperCheck=sql("SELECT (storage.foldername('a/b/c.jpg')=ARRAY['a','b']::text[] AND storage.filename('a/b/c.jpg')='c.jpg' AND storage.extension('a/b/c.jpg')='jpg' AND storage.foldername('c.jpg')=ARRAY[]::text[] AND storage.filename('c.jpg')='c.jpg' AND storage.extension('a/b/arquivo.tar.gz')='gz')::text;")==='true';
 const rlsCheck=sql("SELECT (count(*)>0 AND bool_and(c.relrowsecurity))::text FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='storage' AND c.relkind='r';")==='true';
 console.log('SM_G1_STORAGE_82_HELPERS='+ (helperCheck?'PASS':'FAIL')+' SM_G1_STORAGE_83_RLS='+ (rlsCheck?'PASS':'FAIL'));
 if(process.env.F1_REQUIRE_MANAGED_CATALOG_MATCH==='yes') assert.ok(helperCheck&&rlsCheck,'Storage 82/83 selected behavior not proven');
 console.log('SM_L04_REAL_RECOVERY_PROVEN=FALSE');
 if(process.env.F1_REQUIRE_MANAGED_CATALOG_MATCH==='yes')assert.ok(all&&pg&&auth&&storage,'Selected managed catalog/history compatibility not proven');
}
async function main(){
 step='managed catalog compatibility diagnostic';
 compareManagedRecoveryCatalog();
 step='empty local fixture';
 assert.equal(sql("SELECT count(*) FROM auth.users"),'0');
 assert.equal(sql("SELECT count(*) FROM storage.objects"),'0');
 assert.equal(sql("SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname='service_requests'"),'0');
 sql(`CREATE TABLE public.providers(id uuid PRIMARY KEY,owner_id uuid NOT NULL);
 CREATE TABLE public.service_requests(id uuid PRIMARY KEY,request_key uuid NOT NULL UNIQUE,customer_id uuid NOT NULL,provider_id uuid,address_details text,latitude numeric,longitude numeric);
 ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;
 ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;
 CREATE POLICY fixture_providers_read ON public.providers FOR SELECT TO authenticated USING(true);
 CREATE POLICY fixture_request_insert ON public.service_requests FOR INSERT TO authenticated WITH CHECK(customer_id=(SELECT auth.uid()));
 CREATE POLICY fixture_request_read ON public.service_requests FOR SELECT TO authenticated USING(customer_id=(SELECT auth.uid()) OR EXISTS(SELECT 1 FROM public.providers p WHERE p.id=provider_id AND p.owner_id=(SELECT auth.uid())));
 REVOKE ALL ON public.service_requests,public.providers FROM anon,authenticated;
 GRANT SELECT ON public.providers TO authenticated;
 GRANT SELECT(id,customer_id,provider_id),INSERT ON public.service_requests TO authenticated;`);
 sql(readFileSync(resolve(root,'supabase/migrations/20261114020317_f1_solicitacao_dados_foto_privada.sql'),'utf8'));
 sql("NOTIFY pgrst, 'reload schema'");
 pass('real F1 migration over disposable fixture');
 const [a,b,c]=await recoverSyntheticAuth();
 assert.equal(new Set([a.id,b.id,c.id]).size,3);
 const pb=uuid(),pc=uuid(),req=uuid(),photo=uuid();
 sql(`INSERT INTO public.providers VALUES ('${pb}','${b.id}'),('${pc}','${c.id}')`);
 const key=a.id+'/'+photo+'.jpg';
 const route='/storage/v1/object/request-photos/'+key;
 const auth='/storage/v1/object/authenticated/request-photos/'+key;
 const sign='/storage/v1/object/sign/request-photos/'+key;
 const pub='/storage/v1/object/public/request-photos/'+key;
 const upload=(p)=>call(p,{method:'POST',jwt:a.jwt,contentType:'image/jpeg',body:jpg,extra:{'x-upsert':'false','cache-control':'no-store'}});
 const signAs=(actor)=>call(sign,{method:'POST',jwt:actor.jwt,contentType:'application/json',body:signBody});
 const remove=(p)=>call('/storage/v1/object/request-photos',{method:'DELETE',jwt:a.jwt,contentType:'application/json',body:JSON.stringify({prefixes:[p]})});
 // G1 recovery drill on synthetic bytes, before attaching the object to a
 // request. Never delete metadata with SQL or use hosted endpoints.
 step='capture synthetic storage configuration';
 assert.equal(process.env.GITHUB_ACTIONS,'true');
 assert.equal(sql('select count(*) from storage.objects'),'0');
 const bucketRoute='/storage/v1/bucket/request-photos';
 const adminStorage=(p,options={})=>call(p,{...options,key:e.SERVICE_ROLE_KEY,jwt:e.SERVICE_ROLE_KEY});
 const sourceBucket=await (await ok('capture private bucket configuration',()=>adminStorage(bucketRoute))).json();
 const config={id:sourceBucket.id,name:sourceBucket.name,public:sourceBucket.public,file_size_limit:sourceBucket.file_size_limit,allowed_mime_types:sourceBucket.allowed_mime_types};
 assert.equal(config.id,'request-photos');assert.equal(config.name,'request-photos');
 assert.equal(config.public,false);assert.equal(Number(config.file_size_limit),5242880);
 assert.deepEqual(config.allowed_mime_types,['image/jpeg']);
 // Policies live on storage.objects, not in bucket metadata. Verify that
 // bucket recovery leaves their definitions intact; not a policy restore.
 const policyQuery="select jsonb_agg(to_jsonb(p) order by policyname)::text from pg_policies p where schemaname='storage' and tablename='objects'";
 const policySnapshot=sql(policyQuery);
 assert.ok(policySnapshot.includes('request-photos'));
 await ok('author uploads original synthetic JPEG',()=>upload(route));
 const original=await ok('capture original object bytes as author',()=>call(auth,{jwt:a.jwt}));
 const saved=Buffer.from(await original.arrayBuffer());
 try{
  assert.deepEqual(saved,jpg);
  const hash=createHash('sha256').update(saved).digest('hex');
  await ok('remove synthetic object via Storage API',()=>remove(key));
  await deny('source object absent before recovery',()=>call(auth,{jwt:a.jwt}));
  assert.equal(sql('select count(*) from storage.objects'),'0');
  await ok('remove empty fixture bucket via Storage API',()=>adminStorage(bucketRoute,{method:'DELETE'}));
  assert.equal(sql("select count(*) from storage.buckets where id='request-photos'"),'0');
  await ok('restore bucket configuration through Storage API',()=>adminStorage('/storage/v1/bucket',{method:'POST',contentType:'application/json',body:JSON.stringify(config)}));
  const restored=await (await ok('read restored bucket configuration',()=>adminStorage(bucketRoute))).json();
  assert.deepEqual({id:restored.id,name:restored.name,public:restored.public,file_size_limit:restored.file_size_limit,allowed_mime_types:restored.allowed_mime_types},config);
  assert.equal(sql(policyQuery),policySnapshot);pass('bucket configuration and unchanged RLS verified');
  await ok('restore original bytes and namespace as author',()=>call(route,{method:'POST',jwt:a.jwt,contentType:'image/jpeg',body:saved,extra:{'x-upsert':'false','cache-control':'no-store'}}));
  const recovered=await ok('read recovered object as original author',()=>call(auth,{jwt:a.jwt}));
  assert.equal(createHash('sha256').update(Buffer.from(await recovered.arrayBuffer())).digest('hex'),hash);
  assert.equal(sql("select count(*) from storage.objects where bucket_id='request-photos'"),'1');
  await deny('outsider cannot read restored object',()=>call(auth,{jwt:c.jwt}));
  await deny('anonymous cannot read restored object',()=>call(pub));
  pass('G1 synthetic storage bytes and private bucket restored');
  console.log('G1_NATIVE_STORAGE_RECOVERY=PASS');
 }finally{saved.fill(0)}

 await deny('other namespace upload rejected',()=>upload('/storage/v1/object/request-photos/'+b.id+'/'+uuid()+'.jpg'));
 await deny('anonymous public URL rejected',()=>call(pub));
 await deny('unassigned B cannot sign',()=>signAs(b));
 await deny('outsider C cannot sign',()=>signAs(c));
 const owned=await ok('author signs',()=>signAs(a));
 const aPath=signedPath(await owned.json());
 const fetched=await ok('signed URL returns bytes without JWT',()=>call(aPath));
 assert.deepEqual(Buffer.from(await fetched.arrayBuffer()),jpg);pass('signed bytes equal');
 await ok('create synthetic request via REST',()=>call('/rest/v1/service_requests',{method:'POST',jwt:a.jwt,contentType:'application/json',body:JSON.stringify({id:req,request_key:photo,customer_id:a.id,provider_id:pb,motorcycle_brand:'Honda',motorcycle_model:'CG 160',motorcycle_year:2024,service_types:['pneu_furado'],photo_path:key})}));
 const signed=await ok('assigned B signs',()=>signAs(b));
 const bPath=signedPath(await signed.json()),issued=Date.now();
 const before=await ok('assigned B signed bytes available',()=>call(bPath));assert.deepEqual(Buffer.from(await before.arrayBuffer()),jpg);
 await deny('outsider C still cannot sign',()=>signAs(c));
 // Assignment change only in the isolated fixture, not a business operation.
 sql(`UPDATE public.service_requests SET provider_id='${pc}' WHERE id='${req}'`);
 await deny('old B cannot obtain new URL',()=>signAs(b));
 await deny('old B direct authenticated access revoked',()=>call(auth,{jwt:b.jwt}));
 await ok('new C may sign',()=>signAs(c));
 step='old signed URL grace';
 const grace=await call(bPath);
 if(grace.ok){assert.deepEqual(Buffer.from(await grace.arrayBuffer()),jpg);console.log('OBS previous signed URL remains valid until expiry')}
 else {assert.ok(grace.status>=400&&grace.status<500);console.log('OBS previous signed URL revoked early')}
 pass('previous signed URL behavior measured');
 // Even if DELETE returns 2xx with an empty result, the linked file must survive.
 step='linked deletion blocked';const deletion=await remove(key);assert.ok(deletion.ok||(deletion.status>=400&&deletion.status<500));
 const linked=await ok('linked photo remains after attempted deletion',()=>call(auth,{jwt:a.jwt}));assert.deepEqual(Buffer.from(await linked.arrayBuffer()),jpg);
 const orphan=a.id+'/'+uuid()+'.jpg';
 await ok('upload orphan JPEG',()=>upload('/storage/v1/object/request-photos/'+orphan));
 await ok('delete orphan via Storage API',()=>remove(orphan));
 await deny('deleted orphan cannot be fetched',()=>call('/storage/v1/object/authenticated/request-photos/'+orphan,{jwt:a.jwt}));
 await new Promise(r=>setTimeout(r,Math.max(0,issued+23000-Date.now())));
 await deny('previous signed URL expires',()=>call(bPath));
 step='storage inventory';assert.equal(sql('SELECT count(*) FROM storage.objects'),'1');pass('only linked fixture remains');
 console.log('F1_NATIVE_HTTP_CHECKS='+checks);console.log('F1_NATIVE_SIGNED_STORAGE=PASS');console.log('HOSTED_PROJECT_TOUCHED=FALSE');console.log('RELEASE=NO_GO');
}
main().catch(()=>{console.error('F1_NATIVE_HTTP=FAIL step='+step);process.exitCode=1});
