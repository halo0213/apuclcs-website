import fs from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
export const emptyDocument=()=>({events:null,regions:{},products:[],features:[],committeeArchives:[]});
const emptyState=()=>({version:0,published:emptyDocument(),draft:null,publishedAt:null});
const fail=(message,status=400)=>Object.assign(Error(message),{status});
const str=(v,max=400)=>{if(typeof v!=='string'||v.length>max)throw fail('文字格式或长度不正确 / Invalid text');return v.trim()};
const obj=v=>{if(!v||typeof v!=='object'||Array.isArray(v))throw fail('资料格式不正确 / Invalid data');return v};
const array=(v,max)=>{if(!Array.isArray(v)||v.length>max)throw fail('项目数量过多或格式不正确 / Invalid list');return v};
const id=v=>{const s=str(v,100);if(!/^[A-Za-z0-9_-]+$/.test(s))throw fail('ID 格式错误');return s};
const url=(v,kind='link')=>{
 const s=str(v,kind==='image'?2200000:2000);if(!s)return '';
 if(kind==='image'&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(s))return s;
 if(/^\/(?!\/)[A-Za-z0-9_./%\-]+$/.test(s)&&!s.includes('..')&&!/^\/(?:api|private|admin)(?:\/|$)/i.test(s))return s;
 if(kind==='link'&&/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(s))return s;
 try{const u=new URL(s);if(['http:','https:'].includes(u.protocol)&&!u.username&&!u.password)return u.href}catch{}
 throw fail('请填写有效的 HTTP(S) 链接 / Invalid URL');
};
const required=(v,max=200)=>{let s=str(v,max);if(!s)throw fail('请填写必填资料 / Required field');return s};
const optional=(v,max=400)=>str(v??'',max);
const unique=(list)=>{if(new Set(list.map(x=>x.id)).size!==list.length)throw fail('项目 ID 重复');return list};
const phone=v=>{const s=optional(v,40);if(s&&!/^\+?[\d\s().-]{6,40}$/.test(s))throw fail('电话号码格式错误 / Invalid phone number');return s};
function contact(raw){const v=obj(raw);return {id:id(v.id),role:required(v.role),roleEn:optional(v.roleEn),name:required(v.name),nameEn:optional(v.nameEn),phone:phone(v.phone)}}
function link(raw){const v=obj(raw);return {id:id(v.id),title:required(v.title),titleEn:optional(v.titleEn),url:url(required(v.url,2000))}}
function event(raw){const v=obj(raw);if(!['活动','招募','通知'].includes(v.category))throw fail('活动类别不正确');if(/^\d{4}-\d{2}-\d{2}$/.test(v.date??'')&&/^\d{4}-\d{2}-\d{2}$/.test(v.endDate??'')&&v.endDate<v.date)throw fail('结束日期不能早于开始日期 / End date precedes start date');return {
 id:id(v.id),title:required(v.title),titleEn:optional(v.titleEn),category:v.category,date:optional(v.date,120),endDate:optional(v.endDate,120),registrationDeadline:optional(v.registrationDeadline,120),time:optional(v.time,160),endTime:optional(v.endTime,160),allDay:v.allDay===true,scheduleRemark:optional(v.scheduleRemark,2000),scheduleRemarkEn:optional(v.scheduleRemarkEn,2000),location:optional(v.location),locationEn:optional(v.locationEn),description:optional(v.description,16000),descriptionEn:optional(v.descriptionEn,16000),poster:url(v.poster??'','image'),register:url(v.register??''),instagram:url(v.instagram??''),sample:v.sample===true,featured:v.featured===true,ongoing:v.ongoing===true,team:optional(v.team,40),recruitments:unique(array(v.recruitments??[],40).map(link)),contacts:unique(array(v.contacts??[],60).map(contact))
 }}
function feature(raw){const v=obj(raw);return {id:id(v.id),title:required(v.title),titleEn:required(v.titleEn),date:optional(v.date,120),description:optional(v.description,12000),descriptionEn:optional(v.descriptionEn,12000),link:url(v.link??''),image:url(v.image??'','image')}}
function block(raw){const v=obj(raw);if(!['text','image','link','contact'].includes(v.kind))throw fail('未知内容类型');return {id:id(v.id),kind:v.kind,title:optional(v.title),titleEn:optional(v.titleEn),text:optional(v.text,12000),textEn:optional(v.textEn,12000),image:url(v.image??'','image'),link:url(v.link??''),name:optional(v.name),nameEn:optional(v.nameEn),phone:phone(v.phone)}}
function region(raw){const r=obj(raw);if(!['append','replace'].includes(r.mode))throw fail('区块模式无效');return {mode:r.mode,title:optional(r.title),titleEn:optional(r.titleEn),blocks:unique(array(r.blocks,80).map(block))}}
function committeeArchive(raw){const v=obj(raw);const source=str(v.region,180);if(!/^(?:about:committee|team:[a-z0-9_-]+:committee)$/.test(source))throw fail('理事会资料来源无效');const archivedAt=str(v.archivedAt,40);if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(archivedAt)||!Number.isFinite(Date.parse(archivedAt)))throw fail('换届日期无效');return {id:id(v.id),region:source,term:required(v.term,80),archivedAt,roster:region(v.roster)}}
function product(raw){const v=obj(raw);if(!['available','coming','soldout'].includes(v.status))throw fail('商品状态不正确 / Invalid product status');
 const price=optional(v.price,12);if(price&&!/^\d{1,7}(?:\.\d{1,2})?$/.test(price))throw fail('价格须为有效 RM 数字 / Invalid price');
 return {id:id(v.id),title:required(v.title),titleEn:required(v.titleEn),category:optional(v.category,80),categoryEn:optional(v.categoryEn,80),description:optional(v.description,12000),descriptionEn:optional(v.descriptionEn,12000),image:url(v.image??'','image'),price,status:v.status,orderUrl:url(v.orderUrl??'')};
}
export function validateDocument(raw){
 const v=obj(raw),regions=obj(v.regions),keys=Object.keys(regions);if(keys.length>250)throw fail('页面区块过多');
 const clean=Object.create(null);for(const key of keys){
  if(!/^[a-zA-Z0-9_:/.-]{1,180}$/.test(key)||['__proto__','constructor','prototype'].includes(key))throw fail('区块 ID 无效');
  clean[key]=region(regions[key]);
 }
 return {events:v.events===null?null:unique(array(v.events,300).map(event)),regions:clean,products:unique(array(v.products??[],200).map(product)),features:unique(array(v.features??[],200).map(feature)),committeeArchives:unique(array(v.committeeArchives??[],120).map(committeeArchive))};
}
export function createContentStore(directory){
 const file=path.join(directory,'site-content.json');let queue=Promise.resolve();
 async function read(){try{return JSON.parse(await fs.readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return emptyState();throw e}}
 async function atomic(state){await fs.mkdir(directory,{recursive:true});const temp=file+'.'+randomUUID()+'.tmp';try{await fs.writeFile(temp,JSON.stringify(state),{mode:0o600});await fs.rename(temp,file)}finally{await fs.rm(temp,{force:true}).catch(()=>{})}}
 function mutate(action){const next=queue.then(action);queue=next.catch(()=>{});return next}
 return {
  read,async public(){const s=await read();return {document:s.published,publishedAt:s.publishedAt}},
  draft(version,raw){return mutate(async()=>{const s=await read();if(version!==s.version)throw fail('其他管理员已修改草稿，请重新登入取得最新版本。 / Draft conflict',409);const doc=validateDocument(raw);const next={...s,version:s.version+1,draft:doc};if(Buffer.byteLength(JSON.stringify(next))>32*1024*1024)throw fail('内容容量已满，请缩减图片大小。',413);await atomic(next);return next})},
  publish(version){return mutate(async()=>{const s=await read();if(version!==s.version)throw fail('草稿版本已变更 / Draft conflict',409);if(!s.draft)throw fail('没有等待发布的草稿');const next={version:s.version+1,published:s.draft,draft:null,publishedAt:new Date().toISOString()};await atomic(next);return next})},
  discard(version){return mutate(async()=>{const s=await read();if(version!==s.version)throw fail('草稿版本已变更 / Draft conflict',409);const next={...s,version:s.version+1,draft:null};await atomic(next);return next})}
 };
}
