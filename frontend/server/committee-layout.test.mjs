import test from 'node:test';
import assert from 'node:assert/strict';
import {visiblePeople,rosterRows} from '../src/user/features/teams/committee-layout.ts';

const p=(name,title,text='决策层')=>({name,nameEn:'',title,text});
test('named society chair appears above the rest of the decision group',()=>{
 const rows=rosterRows('决策层',visiblePeople([p('甲','主席'),p('乙','副主席'),p('丙','副主席'),p('丁','秘书'),p('待公布','财政')]));
 assert.deepEqual(rows.map(row=>row.map(x=>x.name)),[['甲'],['乙','丙'],['丁']]);
});
test('vice presidents and external affairs share a row; finance and secretary share the next',()=>{
 const rows=rosterRows('决策层',[p('秘书','秘书'),p('外务','外务总监'),p('主席','主席'),p('财政','财政'),p('副主席','副主席')]);
 assert.deepEqual(rows.map(row=>row.map(x=>x.name)),[['主席'],['外务','副主席'],['秘书','财政']]);
});
test('team leader appears above deputies even if added later',()=>{
 const rows=rosterRows('小组组长',[p('乙','副组长'),p('甲','组长'),p('丙','成员')]);
 assert.deepEqual(rows.map(row=>row.map(x=>x.name)),[['甲'],['乙','丙']]);
});
test('six deputy group leaders remain six with no fixed roster count',()=>{
 const members=Array.from({length:6},(_,i)=>p(`成员${i+1}`,'副组长','小组组长'));
 assert.equal(rosterRows('小组组长',visiblePeople(members))[0].length,6);
});
