// CP-020: disposable PGlite 0.6.4 only. No external DB URI or machine data.
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { citext } from '@electric-sql/pglite/contrib/citext';
import { readFileSync,readdirSync } from 'node:fs';
let passed=0;
const pass=x=>{console.log('PASS',x);passed++};
const q=async(db,sql)=>(await db.query(sql)).rows;
const count=async(db,sql)=>(await q(db,sql))[0].n;
async function reject(db,sql,code,label){
  let error;try{await db.exec(sql);}catch(e){error=e;}
  assert.equal(error?.code,code,label+': '+error?.message);pass(label);
}
const file=p=>readFileSync(p,'utf8');
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002',
      c='00000000-0000-0000-0000-000000000003',d='00000000-0000-0000-0000-000000000004',
      e='00000000-0000-0000-0000-000000000005',f='00000000-0000-0000-0000-000000000006',
      g='00000000-0000-0000-0000-000000000007',h='00000000-0000-0000-0000-000000000008',
      i='00000000-0000-0000-0000-000000000009',j='00000000-0000-0000-0000-000000000010',
      k='00000000-0000-0000-0000-000000000011',z='00000000-0000-0000-0000-000000000099';
const db=await PGlite.create({extensions:{pgcrypto,citext}});
try{
  console.log((await q(db,'SELECT version()'))[0].version);
  for(const p of readdirSync('database/schema').sort())await db.exec(file('database/schema/'+p));
  for(const p of readdirSync('database/seeds').sort())await db.exec(file('database/seeds/'+p));
  assert.equal(await count(db,'SELECT count(*) n FROM licenses'),0);pass('all baseline seeds execute without creating license claims');
  await db.exec(`INSERT INTO contributors(contributor_id,canonical_id,display_name) VALUES('${a}','FAKE-CON','synthetic');
    INSERT INTO calibrations(calibration_id,canonical_id,instrument_name,calibrated_at,expires_at) VALUES('${b}','FAKE-CAL','synthetic','2025-01-01','2026-01-01');
    INSERT INTO measurements(measurement_id,canonical_id,title,value,units,uncertainty,calibration_id,contributor_id,evidence_level,measured_at) VALUES('${c}','FAKE-MEAS','synthetic',2,'mm',0.1,'${b}','${a}','A','2025-06-01');
    INSERT INTO sources(source_id,canonical_id,title) VALUES('${d}','FAKE-S','synthetic');
    INSERT INTO claims(claim_id,canonical_id,statement,source_id) VALUES('${e}','FAKE-CLAIM','synthetic','${d}');`);
  for(const p of ['010_integrity_floor.sql','011_typed_endpoints.sql'])await db.exec(file('database/migrations/'+p));
  const before=await q(db,'SELECT measurement_id,canonical_id,title,value,units,uncertainty,calibration_id,contributor_id,evidence_level,measured_at,status,updated_at FROM measurements');
  const oldCalibration=await q(db,'SELECT calibration_id,canonical_id,instrument_name,calibrated_at,expires_at,updated_at FROM calibrations');
  await db.exec(file('database/migrations/012_adr0009_enum_extensions.sql'));
  await db.exec(file('database/migrations/013_machine_instrument_projection.sql'));
  assert.deepEqual(await q(db,'SELECT measurement_id,canonical_id,title,value,units,uncertainty,calibration_id,contributor_id,evidence_level,measured_at,status,updated_at FROM measurements'),before);pass('legacy measurement unchanged');
  assert.deepEqual(await q(db,'SELECT calibration_id,canonical_id,instrument_name,calibrated_at,expires_at,updated_at FROM calibrations'),oldCalibration);pass('legacy calibration unchanged');
  assert.equal(await count(db,'SELECT count(*) n FROM machines'),0);
  assert.equal(await count(db,'SELECT count(*) n FROM instruments'),0);pass('no inferred machines or instruments');
  assert.deepEqual(await q(db,'SELECT machine_id,instrument_id,asset_id,procedure_id,quantity FROM measurements'),[{machine_id:null,instrument_id:null,asset_id:null,procedure_id:null,quantity:null}]);pass('legacy links remain unassigned');
  const blockers=async()=>(await q(db,`SELECT blockers FROM v_measurement_release_blockers WHERE measurement_id='${c}'`))[0].blockers;
  assert.deepEqual((await blockers()).sort(),['not_verified','missing_machine','missing_quantity','missing_instrument','calibration_instrument_unassigned'].sort());pass('legacy blockers distinguish missing identities');
  await db.exec(`INSERT INTO machines(machine_id,canonical_id,manufacturer,model_number) VALUES('${f}','FAKE-MACHINE','synthetic','x'),('${g}','FAKE-MACHINE2','synthetic','y');
    INSERT INTO instruments(instrument_id,canonical_id,instrument_type) VALUES('${h}','FAKE-INST','synthetic'),('${i}','FAKE-INST2','synthetic');`);
  assert.deepEqual(await q(db,'SELECT * FROM v_provenance_identity_mismatch'),[]);pass('new typed keys reconcile');
  await reject(db,`INSERT INTO machines(canonical_id,manufacturer,model_number) VALUES('FAKE-MACHINE','synthetic','z')`,'23505','machine canonical ID unique');
  await reject(db,`INSERT INTO instruments(canonical_id,instrument_type) VALUES(' ','synthetic')`,'23514','blank instrument identifier rejected');
  await reject(db,`UPDATE machines SET canonical_id='changed' WHERE machine_id='${f}'`,'55000','machine canonical ID immutable');
  await reject(db,`UPDATE instruments SET instrument_id=gen_random_uuid() WHERE instrument_id='${h}'`,'55000','instrument UUID immutable');
  await reject(db,`UPDATE measurements SET instrument_id='${z}' WHERE measurement_id='${c}'`,'23503','unknown instrument rejected');
  await reject(db,`UPDATE claims SET machine_id='${z}' WHERE claim_id='${e}'`,'23503','unknown machine rejected');
  await db.exec(`UPDATE measurements SET machine_id='${f}',quantity='synthetic',instrument_id='${h}',status='verified' WHERE measurement_id='${c}';
    UPDATE calibrations SET instrument_id='${i}' WHERE calibration_id='${b}'`);
  assert.deepEqual(await blockers(),['calibration_instrument_mismatch']);pass('same-name but wrong instrument detected');
  await db.exec(`UPDATE calibrations SET instrument_id='${h}' WHERE calibration_id='${b}'`);
  assert.deepEqual(await blockers(),[]);pass('matching explicitly assigned instrument and interval clear synthetic evidence-field blockers');
  await db.exec(`UPDATE measurements SET measured_at='2026-02-01' WHERE measurement_id='${c}'`);
  assert.deepEqual(await blockers(),['measurement_after_calibration_expiry']);pass('prior expiry check preserved');
  await db.exec(`UPDATE measurements SET measured_at='2025-06-01' WHERE measurement_id='${c}';
    INSERT INTO chapters(chapter_id,canonical_id,volume,chapter_number,title,filename,machine_id) VALUES('${j}','FAKE-CH',1,1,'synthetic','fake.md','${g}');
    UPDATE claims SET machine_id='${f}',chapter_id='${j}',contributor_id='${a}' WHERE claim_id='${e}';
    INSERT INTO procedures(procedure_id,canonical_id,title,machine_id,chapter_id) VALUES('${k}','FAKE-P','synthetic','${g}','${j}');
    UPDATE measurements SET procedure_id='${k}' WHERE measurement_id='${c}'`);
  assert.equal(await count(db,'SELECT count(*) n FROM v_chapter_scope_review'),1);pass('cross-machine claim/chapter association flagged');
  assert.deepEqual(await blockers(),['procedure_machine_mismatch']);pass('cross-machine procedure association flagged');
  await reject(db,`DELETE FROM instruments WHERE instrument_id='${h}'`,'23503','linked instrument deletion rejected');
  await reject(db,`TRUNCATE instruments CASCADE`,'55000','instrument truncate rejected');
  await db.exec(`INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid,source_id) VALUES
    ('instrument','${h}','calibrates','measurement','${c}','${d}'),
    ('procedure','${k}','uses','instrument','${h}',NULL),
    ('measurement','${c}','measures','machine','${f}',NULL)`);
  assert.equal(await count(db,'SELECT count(*) n FROM v_graph_projection_edges'),3);pass('three new ADR relationship kinds project');
  assert.deepEqual(await q(db,'SELECT * FROM v_graph_projection_semantic_review'),[]);pass('three synthetic ADR directions pass review');
  await db.exec(`INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('machine','${f}','uses','instrument','${h}')`);
  assert.equal(await count(db,'SELECT count(*) n FROM v_graph_projection_semantic_review'),1);pass('existing endpoints in wrong ADR direction flagged, not deleted');
  await db.exec(`DELETE FROM relationships WHERE from_kind='machine' AND from_uuid='${f}'`);
  assert.equal(await count(db,"SELECT count(*) n FROM v_graph_projection_edges WHERE source_id IS NOT NULL"),1);pass('canonical source link projects');
  await reject(db,`INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('machine','${h}','measures','measurement','${c}')`,'23503','typed endpoint rejects instrument UUID as machine');
  await reject(db,`INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid,source_id) VALUES('instrument','${h}','calibrates','measurement','${c}','${z}')`,'23503','unknown relationship source rejected');
  assert.equal(await count(db,"SELECT count(*) n FROM v_graph_projection_vertices WHERE kind IN ('machine','instrument')"),4);pass('all machine/instrument vertices derive live from canonical tables');
  assert.equal(await count(db,'SELECT count(*) n FROM v_graph_projection_node_mismatch'),10);pass('missing legacy vertices detected without mutation');
  assert.equal(await count(db,'SELECT count(*) n FROM v_graph_projection_edge_mismatch'),3);pass('missing legacy edges detected');
  await db.exec('INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) SELECT * FROM v_graph_projection_vertices');
  await db.exec(`INSERT INTO graph_edges(from_node,relationship_kind,to_node,confidence,evidence_level,metadata)
    SELECT f.node_uuid,r.relationship_kind,t.node_uuid,r.confidence,r.evidence_level,r.metadata
    FROM relationships r JOIN graph_nodes f ON (f.object_kind,f.object_uuid)=(r.from_kind,r.from_uuid)
    JOIN graph_nodes t ON (t.object_kind,t.object_uuid)=(r.to_kind,r.to_uuid)`);
  assert.deepEqual(await q(db,'SELECT * FROM v_graph_projection_node_mismatch'),[]);
  assert.deepEqual(await q(db,'SELECT * FROM v_graph_projection_edge_mismatch'),[]);pass('synthetic matching legacy projection reconciles');
  await db.exec(`UPDATE machines SET description='new',model_number='z' WHERE machine_id='${f}'`);
  assert.equal(await count(db,'SELECT count(*) n FROM v_graph_projection_node_mismatch'),2);pass('stale label plus missing current label detected');
  await db.exec('INSERT INTO graph_edges(from_node,relationship_kind,to_node,confidence,evidence_level,metadata) SELECT from_node,relationship_kind,to_node,confidence,evidence_level,metadata FROM graph_edges LIMIT 1');
  assert.equal(await count(db,'SELECT count(*) n FROM v_graph_projection_edge_mismatch'),1);pass('duplicate edge multiplicity detected');
  await db.exec('CREATE ROLE synthetic_writer; GRANT USAGE ON SCHEMA public TO synthetic_writer; GRANT INSERT ON instruments TO synthetic_writer; SET ROLE synthetic_writer');
  try{
    await db.exec(`INSERT INTO instruments(instrument_id,canonical_id,instrument_type) VALUES('${z}','FAKE-ROLE','synthetic')`);
    await reject(db,`INSERT INTO provenance_identity(kind,object_uuid) VALUES('machine','${z}')`,'42501','writer cannot directly modify registry');
    await reject(db,`INSERT INTO v_graph_projection_vertices(kind,object_uuid,canonical_id,title) VALUES('machine','${z}','FAKE-BAD','synthetic')`,'55000','vertex projection is not automatically updatable');
  }finally{await db.exec('RESET ROLE');}
  assert.deepEqual(await q(db,'SELECT * FROM v_provenance_identity_mismatch'),[]);pass('least privilege insert leaves registry consistent');
  await reject(db,"DELETE FROM v_graph_projection_edges",'55000','edge projection is not automatically updatable even for owner');
  await db.exec(`INSERT INTO licenses(canonical_id,short_name,full_name) VALUES('FAKE-LIC','synthetic','synthetic')`);
  for(let n=0;n<2;n++)for(const p of readdirSync('database/seeds').sort())await db.exec(file('database/seeds/'+p));
  assert.equal(await count(db,'SELECT count(*) n FROM licenses'),1);pass('seed rerun preserves existing synthetic license without adding or rewriting');
  assert.equal(await count(db,"SELECT count(*) n FROM licenses WHERE canonical_id='FAKE-LIC' AND short_name='synthetic'"),1);pass('license content preserved');
}finally{await db.close();}
console.log('PASS count:',passed);
