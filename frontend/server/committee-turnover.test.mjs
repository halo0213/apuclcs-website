import test from 'node:test';
import assert from 'node:assert/strict';
import {startNewCommitteeTerm,undoCommitteeTurnover} from '../src/user/features/teams/committee-turnover.ts';

const person={id:'person-1',kind:'contact',title:'主席',titleEn:'President',text:'决策层',textEn:'',image:'https://example.com/portrait.webp',link:'',name:'测试',nameEn:'Test',phone:'+60123456789'};
const base={events:null,regions:{'about:committee':{mode:'replace',title:'理事会',titleEn:'Committee',blocks:[person]}},products:[],features:[],committeeArchives:[]};
test('turnover snapshots the full roster and can undo without losing phone or photo',()=>{
 const next=startNewCommitteeTerm(base,'about:committee','理事会','Committee',[person],'2025/26 第十六届','archive-1','2026-12-23T00:00:00.000Z');
 assert.equal(next.regions['about:committee'].blocks.length,0);
 assert.deepEqual(next.committeeArchives[0].roster.blocks,[person]);
 assert.deepEqual(undoCommitteeTurnover(next,'archive-1'),base);
});
test('undo protects newly entered members and past terms',()=>{
 const first=startNewCommitteeTerm(base,'about:committee','理事会','Committee',[person],'2025/26','archive-1','2026-12-23T00:00:00.000Z');
 assert.throws(()=>undoCommitteeTurnover({...first,regions:{'about:committee':base.regions['about:committee']}},'archive-1'),/新一届/);
 assert.throws(()=>startNewCommitteeTerm(first,'about:committee','理事会','Committee',[],'2026/27','archive-2','2027-12-23T00:00:00.000Z'),/名单为空/);
});
