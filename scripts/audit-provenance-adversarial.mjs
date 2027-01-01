// CP-022 observational counterexamples; synthetic PGlite only.
// Success reproduces explicit limitations, NOT deployment or release approval.
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { citext } from '@electric-sql/pglite/contrib/citext';
import { readFileSync,readdirSync } from 'node:fs';
const db=await PGlite.create({extensions:{pgcrypto,citext}});
const q=async sql=>(await db.query(sql)).rows;
let observed=0;
const note=x=>{console.log('COUNTEREXAMPLE',x);observed++};
const id=n=>'00000000-0000-0000-0000-'+String(n).padStart(12,'0');
try {
  for(const d of ['database/schema','database/migrations'])
    for(const p of readdirSync(d).sort()) if(p.endsWith('.sql')&&Number(p.slice(0,3))<=13)await db.exec(readFileSync(d+'/'+p,'utf8'));
  await db.exec(`INSERT INTO contributors(contributor_id,canonical_id,display_name) VALUES('${id(1)}','FAKE-CON','synthetic');
  INSERT INTO instruments(instrument_id,canonical_id,instrument_type) VALUES('${id(2)}','FAKE-I','synthetic'),('${id(3)}',chr(9),'synthetic');
  INSERT INTO machines(machine_id,canonical_id,manufacturer,model_number) VALUES('${id(4)}','FAKE-M','synthetic','synthetic');
  INSERT INTO calibrations(calibration_id,canonical_id,instrument_name,calibrated_at,expires_at,instrument_id) VALUES('${id(5)}','FAKE-C','synthetic','2025-01-01','2026-01-01','${id(2)}');
  INSERT INTO measurements(measurement_id,canonical_id,title,value,units,uncertainty,calibration_id,contributor_id,evidence_level,measured_at,status,machine_id,instrument_id,quantity)
  VALUES('${id(6)}','FAKE-MEAS','synthetic',1,chr(9),0,'${id(5)}','${id(1)}','A','2025-06-01','verified','${id(4)}','${id(2)}',chr(10));`);
  assert.equal((await q("SELECT canonical_id FROM instruments WHERE instrument_id='"+id(3)+"'"))[0].canonical_id,'\t');
  note('ASCII tab-only instrument canonical ID accepted; btrim default only strips spaces');
  assert.deepEqual((await q("SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+id(6)+"'"))[0].blockers,[]);
  note('tab-only unit/newline-only quantity, zero assigned uncertainty and no certificate/raw evidence yield no listed blocker');
  await db.exec(`UPDATE calibrations SET expires_at='2025-03-01' WHERE calibration_id='${id(5)}'`);
  assert.equal((await q("SELECT status FROM measurements WHERE measurement_id='"+id(6)+"'"))[0].status,'verified');
  assert.deepEqual((await q("SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='"+id(6)+"'"))[0].blockers,['measurement_after_calibration_expiry']);
  note('status verified remains after later calibration expiry change; live view is mandatory review');
  await db.exec(`INSERT INTO claims(claim_id,canonical_id,statement,status) VALUES('${id(7)}','FAKE-CLAIM','synthetic','verified')`);
  assert.deepEqual((await q("SELECT source_id,evidence_level,contributor_id,chapter_id,machine_id FROM claims WHERE claim_id='"+id(7)+"'"))[0],{source_id:null,evidence_level:null,contributor_id:null,chapter_id:null,machine_id:null});
  note('verified claim status alone does not establish evidence/source/scope; no claim release gate implemented');
  await db.exec(`INSERT INTO sources(source_id,canonical_id,title) VALUES('${id(7)}','FAKE-SAME-UUID','synthetic')`);
  assert.equal((await q("SELECT count(*) n FROM provenance_identity WHERE object_uuid='"+id(7)+"'"))[0].n,2);
  let err;try{await db.exec(`INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('source','${id(7)}','supports','claim','${id(7)}')`)}catch(e){err=e}
  assert.equal(err?.code,'23514');
  note('two valid composite identities share UUID, but legacy relationship self-edge check rejects distinct kinds');
  await db.exec(`INSERT INTO sources(source_id,canonical_id,title) VALUES('${id(8)}','FAKE-REUSE','synthetic');DELETE FROM sources WHERE source_id='${id(8)}';INSERT INTO sources(source_id,canonical_id,title) VALUES('${id(8)}','FAKE-REUSE','different synthetic')`);
  assert.equal((await q("SELECT title FROM sources WHERE source_id='"+id(8)+"'"))[0].title,'different synthetic');
  assert.deepEqual(await q('SELECT * FROM v_provenance_identity_mismatch'),[]);
  note('unreferenced deleted identity can be reused; zero registry mismatch cannot prove lifetime retention');
  await db.exec(`INSERT INTO revisions(revision_id,object_kind,object_uuid,version,summary) VALUES('${id(9)}','claim','${id(7)}','v1','synthetic');
  UPDATE revisions SET summary='changed synthetic' WHERE revision_id='${id(9)}';`);
  assert.equal((await q("SELECT summary FROM revisions WHERE revision_id='"+id(9)+"'"))[0].summary,'changed synthetic');
  note('revision payload remains mutable; append-only event guarantee does not extend to revision rows');
  console.log('OBSERVED count:',observed);
} finally { await db.close(); }
