// CP-017: test typed key migration in disposable PGlite 0.6.4 only.
// No production DB, auth data or URI accepted.
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { citext } from '@electric-sql/pglite/contrib/citext';
import { readFileSync,readdirSync } from 'node:fs';
const floor=readFileSync('database/migrations/010_integrity_floor.sql','utf8');
const migration=readFileSync('database/migrations/011_typed_endpoints.sql','utf8');
let passed=0;
function pass(label){++passed;console.log('PASS',label);}
async function start(){
  const db=await PGlite.create({extensions:{pgcrypto,citext}});
  for(const f of readdirSync('database/schema').sort()) await db.exec(readFileSync('database/schema/'+f,'utf8'));
  await db.exec(floor); return db;
}
async function q(db,sql){return (await db.query(sql)).rows;}
async function reject(db,sql,code,label){
 let caught;try{await db.exec(sql);}catch(e){caught=e;}
 assert.equal(caught?.code,code,label+': '+caught?.message);pass(label);
}
const a='00000000-0000-0000-0000-000000000001', b='00000000-0000-0000-0000-000000000002',
      c='00000000-0000-0000-0000-000000000003', d='00000000-0000-0000-0000-000000000004',
      e='00000000-0000-0000-0000-000000000005', z='00000000-0000-0000-0000-000000000099';
const db=await start();
try{
  console.log((await q(db,'SELECT version()'))[0].version);
  await db.exec("INSERT INTO claims(claim_id,canonical_id,statement) VALUES('"+a+"','FAKE-C','synthetic'); INSERT INTO sources(source_id,canonical_id,title) VALUES('"+b+"','FAKE-S','synthetic');");
  await db.exec("INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','"+b+"','supports','claim','"+a+"')");
  await db.exec("INSERT INTO revisions(revision_id,object_kind,object_uuid,version) VALUES('"+c+"','claim','"+a+"','0.1')");
  await db.exec("INSERT INTO events(event_id,object_kind,object_uuid,action) VALUES('"+d+"','revision','"+c+"','record')");
  await db.exec("INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','"+a+"','FAKE-C','synthetic')");
  await db.exec(migration);
  assert.equal((await q(db,"SELECT count(*) n FROM provenance_identity"))[0].n,4);
  assert.deepEqual(await q(db,"SELECT * FROM v_provenance_identity_mismatch"),[]);pass('backfill exact four canonical keys, no mismatch');
  assert.equal((await q(db,"SELECT count(*) n FROM relationships"))[0].n,1);pass('valid legacy relationships retained');
  await reject(db,"INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','"+z+"','supports','claim','"+a+"')",'23503','dangling from-endpoint rejected');
  await reject(db,"INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','"+b+"','supports','claim','"+z+"')",'23503','dangling to-endpoint rejected');
  await reject(db,"INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('claim','"+b+"','supports','claim','"+a+"')",'23503','wrong kind even with real UUID rejected');
  await reject(db,"INSERT INTO revisions(object_kind,object_uuid,version) VALUES('claim','"+z+"','0.2')",'23503','dangling revision rejected');
  await reject(db,"INSERT INTO events(object_kind,object_uuid,action) VALUES('claim','"+z+"','record')",'23503','dangling event rejected');
  await reject(db,"INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','"+z+"','FAKE-X','synthetic')",'23503','dangling graph node rejected');
  await reject(db,"DELETE FROM claims WHERE claim_id='"+a+"'",'23503','referenced object deletion rejected');
  await reject(db,"DELETE FROM revisions WHERE revision_id='"+c+"'",'23503','event reference prevents revision deletion');
  await reject(db,"UPDATE revisions SET revision_id=gen_random_uuid() WHERE revision_id='"+c+"'",'55000','revision UUID immutable');
  await reject(db,"TRUNCATE claims CASCADE",'55000','truncate cannot bypass registry');
  await db.exec("INSERT INTO sources(source_id,canonical_id,title) VALUES('"+e+"','FAKE-NEW','synthetic')");
  assert.equal((await q(db,"SELECT count(*) n FROM provenance_identity WHERE kind='source' AND object_uuid='"+e+"'"))[0].n,1);pass('new source key derived');
  await db.exec("DELETE FROM sources WHERE source_id='"+e+"'");
  assert.equal((await q(db,"SELECT count(*) n FROM provenance_identity WHERE kind='source' AND object_uuid='"+e+"'"))[0].n,0);pass('unreferenced delete removes derived key');
  await db.exec("BEGIN; SET CONSTRAINTS ALL DEFERRED; INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','"+e+"','supports','claim','"+a+"'); INSERT INTO sources(source_id,canonical_id,title) VALUES('"+e+"','FAKE-NEW2','synthetic'); COMMIT;");
  assert.equal((await q(db,"SELECT count(*) n FROM relationships WHERE from_uuid='"+e+"'"))[0].n,1);pass('deferred valid transaction succeeds');
  await db.exec("BEGIN; SET CONSTRAINTS ALL DEFERRED; INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','"+z+"','supports','claim','"+a+"')");
  await reject(db,"COMMIT",'23503','invalid deferred transaction rejected at commit');
  await db.exec("ROLLBACK");
  assert.equal((await q(db,"SELECT count(*) n FROM relationships WHERE from_uuid='"+z+"'"))[0].n,0);pass('failed deferred transaction did not persist');
  assert.deepEqual(await q(db,"SELECT * FROM v_provenance_identity_mismatch"),[]);pass('registry matches after mutations and failed transactions');
  await db.exec("CREATE ROLE synthetic_writer; GRANT USAGE ON SCHEMA public TO synthetic_writer; GRANT INSERT ON sources TO synthetic_writer; SET ROLE synthetic_writer");
  try{
    await db.exec("INSERT INTO sources(source_id,canonical_id,title) VALUES('"+z+"','FAKE-ROLE','synthetic')");
    pass('least-privilege writer can insert canonical source via trigger');
    await reject(db,"INSERT INTO provenance_identity(kind,object_uuid) VALUES('claim','"+z+"')",'42501','ordinary writer cannot modify derived registry directly');
    await reject(db,"DELETE FROM provenance_identity",'42501','ordinary writer cannot delete derived registry');
  } finally {await db.exec("RESET ROLE");}
  assert.deepEqual(await q(db,"SELECT * FROM v_provenance_identity_mismatch"),[]);pass('least-privilege writes preserve parity');
}finally{await db.close();}

for(const [label,sql] of [
 ["relationship","INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','"+b+"','supports','claim','"+a+"')"],
 ["revision","INSERT INTO revisions(object_kind,object_uuid,version) VALUES('claim','"+a+"','0.1')"],
 ["event","INSERT INTO events(object_kind,object_uuid,action) VALUES('claim','"+a+"','record')"],
 ["node","INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','"+a+"','FAKE','synthetic')"]]){
  const d=await start();
  try{
    await d.exec(sql);
    const before=(await q(d,"SELECT count(*) n FROM "+({relationship:'relationships',revision:'revisions',event:'events',node:'graph_nodes'}[label])))[0].n;
    await reject(d,migration,'23503','legacy dangling '+label+' blocks migration');
    await d.exec('ROLLBACK');
    assert.equal((await q(d,"SELECT count(*) n FROM "+({relationship:'relationships',revision:'revisions',event:'events',node:'graph_nodes'}[label])))[0].n,before);
    assert.equal((await q(d,"SELECT count(*) n FROM information_schema.tables WHERE table_name='provenance_identity'"))[0].n,0);pass('legacy '+label+' remains untouched after rollback');
  }finally{await d.close();}
}
console.log('PASS count:',passed);
