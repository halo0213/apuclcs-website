import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import os from 'node:os';import path from 'node:path';import {createContentStore,validateDocument} from './content.mjs';
test('draft stays private, publish atomic, optimistic conflict, discard',async()=>{const dir=await fs.mkdtemp(path.join(os.tmpdir(),'clcs-content-'));try{
 const store=createContentStore(dir);const doc={events:[{id:'event-x',title:'测试活动',titleEn:'Test Event',category:'活动',description:'测试',descriptionEn:'Test',recruitments:[{id:'r1',title:'助手招募',titleEn:'Helper Recruitment',url:'https://example.com/form'}],contacts:[{id:'c1',role:'主席',roleEn:'Chairperson',name:'测试',nameEn:'Test',phone:'+60123456789'}]}],regions:{}};
 const saved=await store.draft(0,doc);assert.equal((await store.public()).document.events,null);assert.equal((await store.read()).draft.events[0].title,'测试活动');
 await assert.rejects(store.publish(0),/conflict/);await store.publish(saved.version);assert.equal((await store.public()).document.events[0].titleEn,'Test Event');
 const edit=await store.draft(saved.version+1,{events:[],regions:{}});await store.discard(edit.version);assert.equal((await store.public()).document.events.length,1);assert.equal((await store.read()).draft,null);
 assert.throws(()=>validateDocument({...doc,events:[{...doc.events[0],register:'javascript:alert(1)'}]}),/URL/);
 }finally{await fs.rm(dir,{recursive:true,force:true})}});
test('merchandise draft is private, validated and backward compatible',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'clcs-products-'));
 try{
  const store=createContentStore(dir);
  const old={events:null,regions:{}};assert.deepEqual(validateDocument(old).products,[]);
  const p={id:'p1',title:'测试商品',titleEn:'Test merchandise',category:'服饰',categoryEn:'Apparel',description:'测试',descriptionEn:'Test',image:'',price:'25.00',status:'available',orderUrl:'https://example.com/form'};
  const doc={...old,products:[p]};
  assert.throws(()=>validateDocument({...doc,products:[{...p,price:'-1'}]}),/price/i);
  assert.throws(()=>validateDocument({...doc,products:[{...p,orderUrl:'javascript:alert(1)'}]}),/URL/);
  assert.throws(()=>validateDocument({...doc,products:[p,p]}),/重复/);
  const draft=await store.draft(0,doc);assert.equal((await store.public()).document.products.length,0);
  assert.equal(draft.draft.products[0].title,p.title);
  const published=await store.publish(draft.version);assert.equal((await store.public()).document.products[0].price,'25.00');
  const deletion=await store.draft(published.version,{...old,products:[]});await store.discard(deletion.version);assert.equal((await store.public()).document.products.length,1);
 }finally{await fs.rm(dir,{recursive:true,force:true})}
});
test('feature cover image survives validation and older features remain compatible',()=>{
 const base={id:'feature1',title:'学会影片',titleEn:'Society video',date:'',description:'简介',descriptionEn:'Description',link:'https://youtu.be/AbCdEf12345'};
 assert.equal(validateDocument({events:null,regions:{},features:[{...base,image:'https://example.com/cover.webp'}]}).features[0].image,'https://example.com/cover.webp');
 assert.equal(validateDocument({events:null,regions:{},features:[base]}).features[0].image,'');
});
test('page copy, external link and scene artwork survive CMS validation',()=>{
 const doc={events:null,regions:{
  'copy:about':{mode:'append',title:'页面文字与链接',titleEn:'Page copy',blocks:[{id:'copy1',kind:'link',title:'about/section/p#0-a1',text:'报名成为会员',link:'https://forms.gle/example'}]},
  'scene:about':{mode:'replace',title:'大背景画面',titleEn:'Page scenery',blocks:[{id:'art1',kind:'image',title:'about',image:'/about-ink-background.png'}]}
 }};
 const saved=validateDocument(doc);
 assert.equal(saved.regions['copy:about'].blocks[0].link,'https://forms.gle/example');
 assert.equal(saved.regions['scene:about'].blocks[0].image,'/about-ink-background.png');
 assert.throws(()=>validateDocument({...doc,regions:{...doc.regions,'copy:about':{...doc.regions['copy:about'],blocks:[{...doc.regions['copy:about'].blocks[0],link:'javascript:alert(1)'}]}}}),/URL/);
});
test('multi-day schedule, all-day choice and editable contacts survive draft validation',()=>{
 const event={id:'two-days',title:'文化节',titleEn:'Culture Festival',category:'活动',date:'2027-01-17',endDate:'2027-01-18',time:'10:00 AM',endTime:'05:30 PM',allDay:false,scheduleRemark:'第二日不同时间',scheduleRemarkEn:'Different time on day two',location:'亚太科技大学',locationEn:'Asia Pacific University',contacts:[{id:'contact1',role:'活动副主席',roleEn:'Event Vice Chairperson',name:'甲',nameEn:'A',phone:'+60123456789'}]};
 const saved=validateDocument({events:[event],regions:{}}).events[0];
 assert.equal(saved.endDate,event.endDate);assert.equal(saved.endTime,event.endTime);assert.equal(saved.scheduleRemark,event.scheduleRemark);assert.equal(saved.contacts[0].roleEn,event.contacts[0].roleEn);
 assert.equal(validateDocument({events:[{...event,allDay:true}],regions:{}}).events[0].allDay,true);
 assert.throws(()=>validateDocument({events:[{...event,endDate:'2027-01-16'}],regions:{}}),/结束日期/);
});
test('committee history survives draft and publication and rejects invalid entries',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'clcs-committee-history-'));
 try{
  const store=createContentStore(dir),roster={mode:'replace',title:'理事会',titleEn:'Committee',blocks:[{id:'p1',kind:'contact',name:'甲',nameEn:'A',title:'主席',titleEn:'President',text:'决策层',textEn:'',image:'https://example.com/photo.webp',phone:'+60123456789',link:''}]};
  const record={id:'term-1',region:'about:committee',term:'2025/26 第十六届',archivedAt:'2026-12-23T00:00:00.000Z',roster};
  const document={events:null,regions:{'about:committee':{...roster,blocks:[]}},committeeArchives:[record]};
  const draft=await store.draft(0,document);assert.equal((await store.public()).document.committeeArchives.length,0);
  await store.publish(draft.version);assert.equal((await store.public()).document.committeeArchives[0].roster.blocks[0].image,'https://example.com/photo.webp');
  assert.throws(()=>validateDocument({...document,committeeArchives:[{...record,region:'about:other'}]}),/资料来源/);
 }finally{await fs.rm(dir,{recursive:true,force:true})}
});
