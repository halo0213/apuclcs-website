import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {assemble,ranking,publicRanking,searchMembers,publicProfile,privateProfile,SHEETS,roleScore} from './database.mjs';
const book=JSON.parse(fs.readFileSync(new URL('./demo.json',import.meta.url)));
test('dynamic denominator, duplicates not double-counted, score range',()=>{
 let db=assemble(book),r=ranking(db,'25/26');assert.equal(r.maximum,45);assert.ok(r.rows.length===6);assert.ok(r.rows.every(p=>p.total<=100&&p.activity<=45));
 const subject=r.rows.find(p=>p.name==='黄同学')??r.rows.at(-1);
 const augmented=structuredClone(book);let events=augmented[SHEETS.events],cs=augmented[SHEETS.certificates],annual=augmented[SHEETS.annual[0]];
 for(let i=0;i<4;i++){let code='DEMO_EXTRA_'+i;events.push([code,code,code,'','','','','','Event','']);let rec=['Lin Zhiyuan','林知远','','',code,'Treasurer','Collected'];cs.push(rec);if(annual!==cs)annual.push(rec)}
 let r2=ranking(assemble(augmented),'25/26');assert.ok(r2.maximum>r.maximum);assert.equal(r2.rows.find(p=>p.id===subject.id).raw,subject.raw);assert.ok(r2.rows.find(p=>p.id===subject.id).activity<subject.activity);
 assert.ok(!('tp' in publicProfile(db,r.rows[0].id,'25/26')));assert.equal(privateProfile(db,'DEMO001').tp,'DEMO001');
});
test('role hierarchy',()=>{assert.equal(roleScore('BOD','Director of External Affair'),20);assert.equal(roleScore('BOD','Media Team Leader'),16);assert.equal(roleScore('EVENT','Participant'),2);assert.equal(roleScore('TEAM','Assistant Team Leader'),20)});
test('duplicate event identities score highest role only',()=>{const x=structuredClone(book);let row=['Lin Zhiyuan','林知远','','','CNY26','Participant','Collected'];x[SHEETS.certificates].push(row);x[SHEETS.annual[0]].push(row);assert.equal(ranking(assemble(x),'25/26').maximum,ranking(assemble(book),'25/26').maximum);});

test('public member search by Chinese, English and full TP; preserve ranks and protect other fields',()=>{const db=assemble(book);const rows=publicRanking(db,'all').rows;const row=rows.find(p=>p.tpDisplay==='DEMO001');assert.ok(row);assert.equal(searchMembers(db,'all',row.name)[0].id,row.id);assert.ok(searchMembers(db,'all',row.englishName.toLowerCase().replaceAll(' ','')).some(p=>p.id===row.id));assert.equal(searchMembers(db,'all','demo001')[0].id,row.id);assert.equal(searchMembers(db,'all','DEMO001')[0].ranked.rank,row.rank);assert.equal(publicProfile(db,row.id,'all').tpDisplay,'DEMO001');assert.notEqual(publicProfile(db,row.id,'all',false).tpDisplay,'DEMO001');assert.ok(!('Email_Address' in row));assert.ok(!('Phone_Number' in row));});
