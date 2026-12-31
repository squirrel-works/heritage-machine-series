// Research-only observational audit. Use fresh disposable PGlite with pgcrypto and citext.
// Run from repository root with @electric-sql/pglite@0.6.4 installed in an isolated copy.
// This script records baseline behavior, including defects. It is not an acceptance test.
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { citext } from '@electric-sql/pglite/contrib/citext';
import { readdirSync, readFileSync } from 'node:fs';
const db=await PGlite.create({extensions:{pgcrypto,citext}});
let results=[];
function note(label, detail){results.push({label,detail}); console.log(label,JSON.stringify(detail))}
async function q(sql){return (await db.query(sql)).rows}
note("server",await q("select version()"));
for(const f of readdirSync("database/schema").sort()){try{await db.exec(readFileSync("database/schema/"+f,"utf8"));note("schema "+f,"applied")}catch(e){note("schema "+f,{code:e.code,msg:e.message});await db.close();process.exit(1)}}
for(const f of readdirSync("database/seeds").sort()){try{await db.exec(readFileSync("database/seeds/"+f,"utf8"));note("seed "+f,"applied")}catch(e){note("seed "+f,{code:e.code,msg:e.message})}}
note("actual tables",await q("select table_name from information_schema.tables where table_schema='public' and table_type='BASE TABLE' order by table_name"));
note("ordinary FK control",await (async()=>{try{await db.exec("INSERT INTO assets(canonical_id,title,asset_type,contributor_id) VALUES('FAKE-A','Invented','text','00000000-0000-0000-0000-000000000099')");return "unexpectedly accepted"}catch(e){return {rejected:e.code}}})());
note("dangling endpoints inserted",await q("INSERT INTO relationships(from_kind,from_uuid,relationship_kind,to_kind,to_uuid) VALUES('claim','00000000-0000-0000-0000-000000000001','supports','source','00000000-0000-0000-0000-000000000002') RETURNING relationship_id"));
note("events collision (different object, different payload)",await q("INSERT INTO events(object_kind,object_uuid,action,reason,new_value) VALUES('claim','00000000-0000-0000-0000-000000000001','update','review','{\"text\":\"synthetic A\"}'),('claim','00000000-0000-0000-0000-000000000002','update','review','{\"text\":\"synthetic B\"}') RETURNING object_uuid,event_hash"));
note("event mutation",await q("UPDATE events SET new_value = '{\"text\":\"changed\"}' WHERE object_uuid='00000000-0000-0000-0000-000000000001' RETURNING object_uuid,event_hash,new_value"));
note("event deletion",await q("DELETE FROM events WHERE object_uuid='00000000-0000-0000-0000-000000000002' RETURNING event_id"));
note("duplicate graph nodes",await q("INSERT INTO graph_nodes(object_kind,object_uuid,canonical_id,title) VALUES('claim','00000000-0000-0000-0000-000000000001','FAKE-C','synthetic'),('claim','00000000-0000-0000-0000-000000000001','FAKE-C','synthetic') RETURNING node_uuid"));
note("invalid measurement",await q("INSERT INTO measurements(canonical_id,title,uncertainty) VALUES('FAKE-M','invented',-1) RETURNING value,units,uncertainty"));
note("claim arbitrary status/confidence",await q("INSERT INTO claims(canonical_id,statement,status,confidence) VALUES('FAKE-C','invented','nonsense',3) RETURNING status,confidence"));
note("touch created_at mutable",await q("UPDATE claims SET created_at='2000-01-01T00:00:00Z' WHERE canonical_id='FAKE-C' RETURNING created_at"));
note("canonical unique control",await (async()=>{try{await db.exec("INSERT INTO claims(canonical_id,statement) VALUES('FAKE-C','duplicate')");return "unexpectedly accepted"}catch(e){return {rejected:e.code}}})());
await db.close();
