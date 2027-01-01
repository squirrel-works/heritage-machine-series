// CP-022 bounded correction candidate. Disposable PGlite, never a production URI.
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { citext } from '@electric-sql/pglite/contrib/citext';
import { readFileSync,readdirSync } from 'node:fs';
let pass=0;const note=x=>{console.log('PASS',x);pass++};
const file=p=>readFileSync(p,'utf8');
const migration=file('database/migrations/014_nonspace_provenance.sql');
const id=n=>'00000000-0000-0000-0000-'+String(n).padStart(12,'0');
const q=async(d,s)=>(await d.query(s)).rows;
async function make(){
 const db=await PGlite.create({extensions:{pgcrypto,citext}});
 for(const d of ['database/schema','database/migrations'])
 for(const p of readdirSync(d).sort()) if(p.endsWith('.sql')&&Number(p.slice(0,3))<=13)await db.exec(file(d+'/'+p));
 return db;
}
async function rejects(db,sql,label){
 let e;try{await db.exec(sql)}catch(err){e=err}
 assert.equal(e?.code,'23514',label+': '+e?.message);note(label);
}
async function seed(db,units='mm',quantity='diameter'){
 await db.exec(`INSERT INTO contributors(contributor_id,canonical_id,display_name) VALUES('${id(1)}','FAKE-CON','synthetic');
 INSERT INTO machines(machine_id,canonical_id,manufacturer,model_number) VALUES('${id(2)}','FAKE-M','synthetic','synthetic');
 INSERT INTO instruments(instrument_id,canonical_id,instrument_type) VALUES('${id(3)}','FAKE-I','synthetic');
 INSERT INTO calibrations(calibration_id,canonical_id,instrument_name,calibrated_at,expires_at,instrument_id) VALUES('${id(4)}','FAKE-C','synthetic','2025-01-01','2026-01-01','${id(3)}');
 INSERT INTO measurements(measurement_id,canonical_id,title,value,units,uncertainty,calibration_id,contributor_id,evidence_level,measured_at,status,machine_id,instrument_id,quantity)
 VALUES('${id(5)}','FAKE-MEAS','synthetic',1,'${units}',0.1,'${id(4)}','${id(1)}','B','2025-06-01','verified','${id(2)}','${id(3)}','${quantity}');`);
}
const db=await make();
try{
 await seed(db);
 const before=await q(db,'SELECT * FROM measurements');
 await db.exec(migration);
 assert.deepEqual(await q(db,'SELECT * FROM measurements'),before);note('valid pre-existing data unchanged');
 assert.equal((await q(db,"SELECT count(*) n FROM pg_constraint WHERE conname LIKE '%_nonspace_id_chk'"))[0].n,11);note('all eleven human-ID table checks installed');
 assert.deepEqual((await q(db,'SELECT blockers FROM v_measurement_release_blockers'))[0].blockers,[]);note('valid synthetic controls retained');
 await rejects(db,"INSERT INTO instruments(canonical_id,instrument_type) VALUES(chr(9),'synthetic')",'tab-only instrument ID rejected');
 await rejects(db,"INSERT INTO instruments(canonical_id,instrument_type) VALUES('FAKE-NEW',chr(10))",'newline-only instrument type rejected');
 await rejects(db,"INSERT INTO sources(canonical_id,title) VALUES(chr(9)||chr(10),'synthetic')",'whitespace-only baseline source ID rejected');
 await rejects(db,"INSERT INTO machines(canonical_id,manufacturer,model_number) VALUES('FAKE-NEW-M',chr(13),'x')",'carriage-return manufacturer rejected');
 await rejects(db,"INSERT INTO machines(canonical_id,manufacturer,model_number) VALUES('FAKE-NEW-M','synthetic',chr(9))",'tab-only model rejected');
 await rejects(db,"UPDATE measurements SET units=chr(9)",'verified whitespace-only units rejected');
 await db.exec("UPDATE measurements SET quantity=chr(10)");
 assert.deepEqual((await q(db,'SELECT blockers FROM v_measurement_release_blockers'))[0].blockers,['missing_quantity']);note('whitespace-only quantity explicitly blocks review without inventing data');
 await db.exec("UPDATE measurements SET status='provisional',units=chr(9)");
 assert.deepEqual((await q(db,'SELECT blockers FROM v_measurement_release_blockers'))[0].blockers,['not_verified','missing_units','missing_quantity']);note('provisional whitespace fields flagged, not rewritten');
 assert.deepEqual(await q(db,'SELECT * FROM v_provenance_identity_mismatch'),[]);note('registry parity preserved');
}finally{await db.close();}
for(const [label,sql] of [
 ['dirty ID',"INSERT INTO sources(canonical_id,title) VALUES(chr(9),'synthetic')"],
 ['dirty verified units','UPDATE measurements SET units=chr(9)']
]){
 const d=await make();
 try{
  await seed(d);await d.exec(sql);
  const before=await q(d,'SELECT * FROM measurements');const sources=await q(d,'SELECT * FROM sources');
  await rejects(d,migration,label+' blocks migration');
  await d.exec('ROLLBACK');
  assert.deepEqual(await q(d,'SELECT * FROM measurements'),before);assert.deepEqual(await q(d,'SELECT * FROM sources'),sources);
  assert.equal((await q(d,"SELECT count(*) n FROM pg_constraint WHERE conname LIKE '%_nonspace_id_chk'"))[0].n,0);note(label+' data and constraints untouched after rollback');
 }finally{await d.close();}
}
console.log('PASS count:',pass);

