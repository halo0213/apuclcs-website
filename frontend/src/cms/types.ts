export type Recruitment={id:string;title:string;titleEn:string;url:string};
export type Contact={id:string;role:string;roleEn:string;name:string;nameEn:string;phone:string};
export type Feature={id:string;title:string;titleEn:string;date:string;description:string;descriptionEn:string;link:string;image?:string};
export type ContentEvent={id:string;title:string;titleEn:string;category:'活动'|'招募'|'通知';date:string;endDate?:string;registrationDeadline?:string;time:string;endTime?:string;allDay?:boolean;scheduleRemark?:string;scheduleRemarkEn?:string;location:string;locationEn:string;description:string;descriptionEn:string;poster:string;register:string;instagram:string;sample:boolean;featured:boolean;ongoing:boolean;team?:string;recruitments:Recruitment[];contacts:Contact[]};
export type Block={id:string;kind:'text'|'image'|'link'|'contact';title:string;titleEn:string;text:string;textEn:string;image:string;link:string;name:string;nameEn:string;phone:string};
export type Region={mode:'append'|'replace';title:string;titleEn:string;blocks:Block[]};
export type CommitteeArchive={id:string;region:string;term:string;archivedAt:string;roster:Region};
export type Product={id:string;title:string;titleEn:string;category:string;categoryEn:string;description:string;descriptionEn:string;image:string;price:string;status:'available'|'coming'|'soldout';orderUrl:string};
export const blankProduct=():Product=>({id:makeId(),title:'',titleEn:'',category:'',categoryEn:'',description:'',descriptionEn:'',image:'',price:'',status:'coming',orderUrl:''});
export type ContentDocument={events:ContentEvent[]|null;regions:Record<string,Region>;products?:Product[];features?:Feature[];committeeArchives?:CommitteeArchive[]};
export type ContentState={version:number;published:ContentDocument;draft:ContentDocument|null;publishedAt:string|null};
export const blankDocument=():ContentDocument=>({events:null,regions:{},products:[],features:[],committeeArchives:[]});
export const makeId=()=>globalThis.crypto?.randomUUID?.()||'c-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
export const blankBlock=(kind:Block['kind']='text'):Block=>({id:makeId(),kind,title:'',titleEn:'',text:'',textEn:'',image:'',link:'',name:'',nameEn:'',phone:''});
export const blankEvent=():ContentEvent=>({id:makeId(),title:'',titleEn:'',category:'活动',date:'',endDate:'',registrationDeadline:'',time:'',endTime:'',allDay:false,scheduleRemark:'',scheduleRemarkEn:'',location:'亚太科技大学',locationEn:'Asia Pacific University',description:'',descriptionEn:'',poster:'',register:'',instagram:'',sample:false,featured:false,ongoing:false,team:'',recruitments:[],contacts:[]});
export const telephone=(s:string)=>s.replace(/[^+\d]/g,'');
export function whatsappLink(value:string){const raw=telephone(value);const digits=raw.startsWith('+')?raw.slice(1):raw.startsWith('0')?'60'+raw.slice(1):raw;return /^\d{8,15}$/.test(digits)?'https://wa.me/'+digits:''}
export function eventDateLabel(event:ContentEvent){return event.date&&event.endDate&&event.endDate!==event.date?event.date+' 至 '+event.endDate:event.date}
export function eventTimeLabel(event:ContentEvent){return event.allDay?'全天 / All day':event.time&&event.endTime?event.time+' – '+event.endTime:event.time||event.endTime||''}
export const categoryEn=(s:string)=>s==='活动'?'Event':s==='招募'?'Recruitment':'Announcement';
