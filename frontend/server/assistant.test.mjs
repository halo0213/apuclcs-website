import test from 'node:test';
import assert from 'node:assert/strict';
import {answerQuestion,eventEnd,siteKnowledge,extractResponse,cleanNavigation} from './assistant.mjs';

test('published events only, date ranges and Malaysian local date drive event answer',async()=>{
 const document={events:[{id:'first',title:'新春庆典',category:'活动',date:'2027-02-27',location:'APU',registrationDeadline:'2026-12-20'},{id:'group',title:'小组练习',category:'活动',date:'2026-12-23 至 2026-12-24',team:'drums'},{id:'past',title:'旧活动',category:'活动',date:'2025-01-01'}],regions:{},products:[]};
 assert.equal(eventEnd('2026年12月23日 至 2026年12月24日'),'2026-12-24');
 const today=new Date('2026-12-23T02:00:00+08:00');
 assert.deepEqual(siteKnowledge(document,today).upcoming.map(x=>x.title),['小组练习','新春庆典']);
 const result=await answerQuestion('最近有什么活动？',[],document,{apiKey:'',now:today});
 assert.match(result.reply,/小组练习/);assert.match(result.reply,/新春庆典/);assert.doesNotMatch(result.reply,/旧活动/);
 assert.deepEqual(result.links.map(x=>x.url),['/events/group','/events/first']);
 assert.doesNotMatch(result.reply,/\/events\//);
});

test('general knowledge is honest without a key; API text extraction handles response output',async()=>{
 const result=await answerQuestion('太阳为什么会发光？',[],{}, {apiKey:''});
 assert.equal(result.source,'unavailable');
 assert.match(result.reply,/AI 服务/);
 assert.equal(extractResponse({output:[{content:[{type:'output_text',text:'太阳通过核聚变释放能量。'}]}]}),'太阳通过核聚变释放能量。');
});
test('recruitment answers offer readable post navigation without raw paths',async()=>{
 const document={events:[{id:'recruit-1',title:'理事招募',category:'招募',date:'2027-01-18'}]};
 const result=await answerQuestion('最近有什么招募？',[],document,{apiKey:'',now:new Date('2026-12-23T02:00:00+08:00')});
 assert.match(result.reply,/理事招募/);
 assert.deepEqual(result.links,[{label:'查看「理事招募」',url:'/announcements/recruit-1'}]);
 const cleaned=cleanNavigation('看帖子 /announcements/recruit-1',siteKnowledge(document));
 assert.equal(cleaned.reply,'看帖子');
 assert.deepEqual(cleaned.links,result.links);
});
