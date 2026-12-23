import { useEffect, useState } from 'react';
import { allEvents } from './events/eventdata';
import {useEditor} from '../../cms/EditorContext';
import {blankEvent,type ContentEvent} from '../../cms/types';
export type Announcement=ContentEvent & {to:string};
const API = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const sampleDescriptions:Record<string,string>={"设计比赛":"A competition for students to showcase their creative design work.","创意比赛":"Encouraging students to use innovative thinking to complete creative projects.","开放日":"An open day introducing courses, facilities and activities to participants.","活动01":"Previously held Event 01.","活动02":"Previously held Event 02.","活动03":"Previously held Event 03."};
const samples:ContentEvent[] = [...allEvents].sort((a,b)=>b.eventDate.localeCompare(a.eventDate)).map((e,i)=>({...blankEvent(),id:`event-${e.eventId}`,title:e.eventName,titleEn:e.eventNameEn,category:'活动',date:e.eventDate,description:e.eventDescription,descriptionEn:sampleDescriptions[e.eventName]||"",poster:e.posterURL,sample:true,featured:i<3,ongoing:e.status==='进行中'}));
export const recruitmentSample:ContentEvent = {...blankEvent(),id:'recruitment-preview',title:'筹委招募',titleEn:'Organising Committee Recruitment',category:'招募',description:'学会招募海报展示。此为原项目示例，当前招募时间与报名方式请以学会正式公告为准。',descriptionEn:'Example recruitment poster. Please refer to official announcements for confirmed details.',poster:allEvents[0]?.posterURL||'/logo/clcs_logo.webp',sample:true,featured:true};
const demo=[...samples,recruitmentSample];
type PublicPost={post_id:number;post_type:string;title:string;description:string;poster_path?:string;event_datetime?:string;post_start_datetime?:string;register_link?:string;ig_link?:string};
function webLink(url?:string){return url&&/^https?:\/\//i.test(url)?url:''}
function posterLink(path?:string){if(!path)return '';try{const u=new URL(path,API+'/');return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
function convert(p:PublicPost,i:number):ContentEvent{return {...blankEvent(),id:`post-${p.post_id}`,title:p.title,category:p.post_type==='recruit'?'招募':p.post_type==='event'?'活动':'通知',date:(p.event_datetime||p.post_start_datetime||'').slice(0,10),description:p.description||'',poster:posterLink(p.poster_path),register:webLink(p.register_link),instagram:webLink(p.ig_link),featured:i<8,team:''}}
export function useAnnouncements(){
 const ed=useEditor();const configured=ed.document.events;
 const [fallback,setFallback]=useState<ContentEvent[]>(demo),[source,setSource]=useState<'loading'|'demo'|'live'>(API?'loading':'demo');
 useEffect(()=>{if(configured!==null||!API)return;const controller=new AbortController();const timeout=window.setTimeout(()=>controller.abort(),4500);let mounted=true;fetch(`${API}/api/posts/public`,{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('API');return r.json()}).then(result=>{if(!result.success||!Array.isArray(result.data))throw Error('API');if(mounted){setFallback(result.data.filter((p:PublicPost)=>p&&typeof p.title==='string'&&Number.isFinite(p.post_id)).map(convert));setSource('live')}}).catch(()=>{if(mounted)setSource('demo')}).finally(()=>window.clearTimeout(timeout));return()=>{mounted=false;controller.abort();window.clearTimeout(timeout)}},[configured===null]);
 const events=configured??fallback;const items:Announcement[]=events.map(e=>({...e,to:e.category==='活动'?'/events/'+e.id:'/announcements/'+e.id}));
 return {items,events,source:configured!==null?'live':source};
}
const READ_KEY='clcs-read-notifications-v4';
export function getReadIds():string[]{try{const v=JSON.parse(localStorage.getItem(READ_KEY)||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[]}catch{return []}}
export function saveReadIds(ids:string[]){try{localStorage.setItem(READ_KEY,JSON.stringify(ids))}catch{/* storage unavailable */}window.dispatchEvent(new Event('clcs-read-change'))}
