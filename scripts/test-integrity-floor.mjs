// CP-016 research tests: isolated PGlite, no database connection string.
// In disposable checkout with @electric-sql/pglite@0.6.4, node scripts/test-integrity-floor.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { citext } from '@electric-sql/pglite/contrib/citext';
import { readFileSync,readdirSync } from 'node:fs';

const migration = readFileSync('database/migrations/010_integrity_floor.sql','utf8');
let passed = 0;
function pass(label){ passed++; console.log('PASS',label); }
async function baseline(){
  const db=await PGlite.create({extensions:{pgcrypto,citext}});
  for(const file of readdirSync('database/schema').sort()) await db.exec(readFileSync('database/schema/'+file,'utf8'));
  return db;
}
async function reject(db,sql,code,label){
  let caught;
  try { await db.exec(sql); } catch(e){caught=e;}
  assert.equal(caught?.code,code, label+': '+caught?.message);
  pass(label);
}
async function row(db,sql){return (await db.query(sql)).rows[0];}
const c='00000000-0000-0000-0000-000000000001';
const claim='00000000-0000-0000-0000-000000000002';
const ev='00000000-0000-0000-0000-000000000003';
const cal='00000000-0000-0000-0000-000000000004';
const validFields="value,units,uncertainty,calibration_id,measured_at,contributor_id";
const values="12,'mm',0.1,'"+cal+"','2026-06-01T00:00:00Z','"+c+"'";
const db=await baseline();
try{
  console.log((await row(db,'select version()')).version);
  await db.exec("INSERT INTO contributors(contributor_id,canonical_id,display_name) VALUES('"+c+"','FAKE-P','Invented'); INSERT INTO claims(claim_id,canonical_id,statement) VALUES('"+claim+"','FAKE-C','Invented');");
  await db.exec("INSERT INTO events(event_id,object_kind,object_uuid,action,reason,new_value) VALUES('"+ev+"','claim','"+claim+"','update','legacy','{\"fake\":\"value\"}');");
  const before=await row(db,"SELECT event_hash, new_value FROM events WHERE event_id='"+ev+"'");
  await db.exec(migration);
  const after=await row(db,"SELECT event_hash, new_value,hash_scheme FROM events WHERE event_id='"+ev+"'");
  assert.deepEqual(after,{...before,hash_scheme:'legacy-v0'});pass('legacy event digest and payload preserved');
  assert.equal((await row(db,"SELECT status FROM claims WHERE claim_id='"+claim+"'")).status,'unverified');
  assert.equal((await row(db,"SELECT updated_at FROM claims WHERE claim_id='"+claim+"'")).updated_at,null);pass('legacy claim status preserved, historical update time unknown');
  assert.equal((await row(db,"INSERT INTO claims(canonical_id,statement) VALUES('FAKE-D','new') RETURNING status")).status,'proposed');pass('new claim defaults proposed');
  await reject(db,"INSERT INTO claims(canonical_id,statement,status) VALUES('FAKE-E','fake','nonsense')",'23514','invalid claim status');
  await reject(db,"INSERT INTO measurements(canonical_id,title,uncertainty) VALUES('M-FAIL','fake',-1)",'23514','negative uncertainty');
  await reject(db,"INSERT INTO measurements(canonical_id,title,uncertainty) VALUES('M-FAIL','fake','NaN')",'23514','NaN uncertainty');
  await reject(db,"INSERT INTO measurements(canonical_id,title,uncertainty) VALUES('M-FAIL','fake','Infinity')",'23514','infinite uncertainty');
  await reject(db,"INSERT INTO measurements(canonical_id,title,value) VALUES('M-FAIL','fake','Infinity')",'23514','infinite value');
  await reject(db,"INSERT INTO measurements(canonical_id,title,value) VALUES('M-FAIL','fake','NaN')",'23514','NaN value');
  await reject(db,"INSERT INTO measurements(canonical_id,title,status) VALUES('M-FAIL','fake','verified')",'23514','empty verified record');
  const provisional=await row(db,"INSERT INTO measurements(canonical_id,title) VALUES('M-DRAFT','fake') RETURNING measurement_id,status");
  assert.equal(provisional.status,'provisional');pass('incomplete measurement is provisional, not verified');
  assert.ok((await row(db,"SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+provisional.measurement_id+"'")).blockers.includes('missing_value'));pass('provisional release blockers visible');
  await reject(db,"INSERT INTO calibrations(canonical_id,instrument_name,calibrated_at,expires_at) VALUES('CAL-FAIL','synthetic','2026-02-01','2026-01-01')",'23514','reversed calibration interval');
  await db.exec("INSERT INTO calibrations(calibration_id,canonical_id,instrument_name,calibrated_at,expires_at) VALUES('"+cal+"','CAL-FAKE','synthetic','2026-01-01T00:00:00Z','2026-12-31T00:00:00Z')");
  const good=await row(db,"INSERT INTO measurements(canonical_id,title,status,evidence_level,"+validFields+") VALUES('M-GOOD','synthetic','verified','C',"+values+") RETURNING measurement_id");
  assert.deepEqual((await row(db,"SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+good.measurement_id+"'")).blockers,[]);pass('complete synthetic measurement has no listed floor blockers');
  await db.exec("UPDATE measurements SET measured_at='2027-01-01T00:00:00Z' WHERE measurement_id='"+good.measurement_id+"'");
  assert.ok((await row(db,"SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+good.measurement_id+"'")).blockers.includes('measurement_after_calibration_expiry'));pass('expired-at-measurement review blocker');
  await db.exec("UPDATE measurements SET measured_at='2025-01-01T00:00:00Z' WHERE measurement_id='"+good.measurement_id+"'");
  assert.ok((await row(db,"SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+good.measurement_id+"'")).blockers.includes('measurement_before_calibration'));pass('before-calibration review blocker');
  await db.exec("UPDATE calibrations SET expires_at=NULL WHERE calibration_id='"+cal+"'");
  assert.ok((await row(db,"SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+good.measurement_id+"'")).blockers.includes('unknown_calibration_expiry'));pass('unknown expiry review blocker');
  await db.exec("INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','"+claim+"','FAKE-C','synthetic')");
  await reject(db,"INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','"+claim+"','FAKE-C','synthetic')",'23505','duplicate projected identity');
  await reject(db,"UPDATE claims SET created_at='2000-01-01T00:00:00Z' WHERE claim_id='"+claim+"'",'55000','creation timestamp immutable');
  await reject(db,"UPDATE claims SET canonical_id='REWRITTEN' WHERE claim_id='"+claim+"'",'55000','canonical ID immutable');
  await reject(db,"UPDATE claims SET claim_id=gen_random_uuid() WHERE claim_id='"+claim+"'",'55000','UUID immutable');
  const upd=await row(db,"UPDATE claims SET statement='changed' WHERE claim_id='"+claim+"' RETURNING updated_at");
  assert.ok(upd.updated_at);pass('real update timestamp recorded');
  const h1=await row(db,"INSERT INTO events(object_kind,object_uuid,action,reason,new_value) VALUES('claim','"+claim+"','update','review','{\"text\":\"one\"}') RETURNING event_id,event_hash,hash_scheme");
  const h2=await row(db,"INSERT INTO events(object_kind,object_uuid,action,reason,new_value) VALUES('claim','"+claim+"','update','review','{\"text\":\"two\"}') RETURNING event_id,event_hash,hash_scheme");
  assert.notEqual(h1.event_hash,h2.event_hash);assert.equal(h1.hash_scheme,'pg-jsonb-array-sha256-v1');pass('new event digest distinguishes different inputs');
  const canon=await row(db,"SELECT event_hash, jsonb_build_array('pg-jsonb-array-sha256-v1',event_id::text,extract(epoch FROM happened_at),actor_id::text,object_kind::text,object_uuid::text,action,old_value,new_value,reason,metadata)::text AS payload FROM events WHERE event_id='"+h1.event_id+"'");
  assert.equal(createHash('sha256').update(canon.payload,'utf8').digest('hex'),canon.event_hash);pass('independent Node SHA-256 over versioned canonical input');
  const hashes=await row(db,"SELECT event_hash,event_payload_digest_v1(event_id,happened_at,actor_id,object_kind,object_uuid,action,old_value,'{\"text\":\"altered\"}'::jsonb,reason,metadata) AS varied FROM events WHERE event_id='"+h1.event_id+"'");
  assert.notEqual(hashes.event_hash,hashes.varied);pass('fixed-identity payload change affects digest');
  const e=(await db.query("SELECT digest_status FROM v_event_integrity ORDER BY digest_status")).rows.map(x=>x.digest_status).sort();
  assert.deepEqual(e,['digest_matches','digest_matches','legacy_partial_digest_not_verified']);pass('digest verification distinguishes legacy and v1');
  await db.exec("SET TIME ZONE 'America/Chicago'");
  assert.equal((await row(db,"SELECT digest_status FROM v_event_integrity WHERE event_id='"+h1.event_id+"'")).digest_status,'digest_matches');pass('digest timezone-independent');
  await reject(db,"UPDATE events SET reason='tamper' WHERE event_id='"+ev+"'",'55000','event update rejected');
  await reject(db,"DELETE FROM events WHERE event_id='"+h1.event_id+"'",'55000','event delete rejected');
  await reject(db,"TRUNCATE events",'55000','event truncate rejected');
} finally{ await db.close(); }

for(const [label,badSql,code,table] of [
 ['negative uncertainty legacy',"INSERT INTO measurements(canonical_id,title,uncertainty) VALUES('BAD','invented',-1)",'23514','measurements'],
 ['invalid claim legacy',"INSERT INTO claims(canonical_id,statement,status) VALUES('BAD','invented','nonsense')",'23514','claims'],
 ['duplicate graph legacy',"INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','"+claim+"','BAD','synthetic'),('claim','"+claim+"','BAD','synthetic')",'23505','graph_nodes']
]){
  const d=await baseline();
  try{
    await d.exec(badSql);
    const before=await row(d,'SELECT count(*) AS n FROM '+table);
    let caught;
    try{await d.exec(migration);}catch(e){caught=e;}
    assert.equal(caught?.code,code,label+': '+caught?.message);
    await d.exec('ROLLBACK');
    assert.deepEqual(await row(d,'SELECT count(*) AS n FROM '+table),before);
    assert.equal((await row(d,"SELECT count(*) n FROM information_schema.columns WHERE table_name='events' AND column_name='hash_scheme'")).n,0);
    pass('migration rolls back rather than rewriting '+label);
  } finally {await d.close();}
}
console.log('PASS count:',passed);
