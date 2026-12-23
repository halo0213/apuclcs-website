import { useParams } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useAnnouncements } from './announcements';
import { EventEdit, EventContactEdit } from '../../cms/EventEditor';
import { Bi } from '../../cms/EditorUI';
import { categoryEn,eventDateLabel,eventTimeLabel,whatsappLink } from '../../cms/types';
import {formatPhoneDisplay} from '../../cms/phone-format';
import './notifications.css';
export function AnnouncementDetail(){
 const {id}=useParams();const {items,events,source}=useAnnouncements();
 const item=items.find(p=>p.id===id||p.id==='event-'+id);
 if(!item)return <main className="clcs-page"><p className="clcs-empty">{source==='loading'?'正在读取活动资讯… / Loading…':'该活动或公告不存在或已下架。 / Event unavailable.'}</p></main>;
 return <main className="clcs-page clcs-announcement-detail v15-event-detail">
 <div className="v15-event-nav"><EventEdit event={item} events={events}/></div>
 <article className="v15-event-article">
 {item.poster&&<div className="v15-event-cover"><div className="v15-event-cover-backdrop" style={{backgroundImage:`url(${JSON.stringify(item.poster)})`}} aria-hidden="true"/><img src={item.poster} alt={item.title}/></div>}
 <header className="v15-event-title"><span className="v15-event-category">{item.category} / {categoryEn(item.category)}{item.sample?' · 示例 / Sample':''}</span><h1>{item.title}</h1>{item.titleEn&&<p>{item.titleEn}</p>}</header>
 <section className="v15-event-section"><h2><Bi zh="活动简介" en="About the Event"/></h2><p>{item.description||'活动简介尚未公布。'}</p>{item.descriptionEn?<p className="v15-english">{item.descriptionEn}</p>:!item.description&&<p className="v15-english">Event description coming soon.</p>}</section>
 <section className="v15-event-section"><h2><Bi zh="活动资讯" en="Event Information"/></h2><div className="v15-info-grid">{[[CalendarDays,'活动日期','Event Date',eventDateLabel(item),''],[Clock,'活动时间','Event Time',eventTimeLabel(item),''],[MapPin,'活动地点','Venue',item.location,item.locationEn]].map(([Icon,zh,en,value,valueEn])=>{const I=Icon as typeof CalendarDays;return <div key={String(en)} className="v15-info-cell"><I size={21}/><div><Bi zh={String(zh)} en={String(en)}/><strong>{String(value||'尚未公布 / TBA')}</strong>{valueEn&&<small>{String(valueEn)}</small>}</div></div>})}</div>{(item.scheduleRemark||item.scheduleRemarkEn)&&<div className="v15-schedule-remark"><strong>备注 / Remark</strong>{item.scheduleRemark&&<p>{item.scheduleRemark}</p>}{item.scheduleRemarkEn&&<p className="v15-english">{item.scheduleRemarkEn}</p>}</div>}</section>
 {item.registrationDeadline&&<section className="v15-event-section"><h2><Bi zh="报名截止日期" en="Registration deadline"/></h2><p>{item.registrationDeadline}</p></section>}
 {item.recruitments.length>0&&<section className="v15-event-section"><h2><Bi zh="正在进行中" en="What's Happening Now"/></h2><div className="v15-event-links">{item.recruitments.map(r=><a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer"><Bi zh={r.title} en={r.titleEn}/><span>填写表单 / Form <ArrowUpRight size={17}/></span></a>)}</div></section>}
 <section className="v15-event-section"><h2><Bi zh="报名链接" en="Registration"/></h2>{item.register?<a className="v15-register-btn" href={item.register} target="_blank" rel="noopener noreferrer">立即报名 / Register now <ArrowUpRight size={18}/></a>:<p className="v15-event-pending"><Bi zh="尚未开放，敬请期待" en="Registration not open yet. Stay tuned!"/></p>}</section>
 <section className="v15-event-section v16-event-contact-section"><div className="v16-contact-heading"><h2><Bi zh="如有任何问题可以联络相关人员" en="For enquiries, contact the event team"/></h2><EventContactEdit event={item} events={events}/></div>
 {item.contacts.length?<div className="v16-event-contacts">{item.contacts.map(c=>{const wa=whatsappLink(c.phone);return <div className="v16-event-contact" key={c.id}><div className="v16-contact-name"><Bi zh={c.role} en={c.roleEn}/><strong>{c.name}</strong>{c.nameEn&&<small>{c.nameEn}</small>}</div>{wa&&<div className="v16-contact-actions"><a className="v16-whatsapp" href={wa} target="_blank" rel="noopener noreferrer" aria-label={'WhatsApp '+c.name}><MessageCircle size={17}/><span>{formatPhoneDisplay(c.phone)}</span></a></div>}</div>})}</div>:<p className="v16-contact-empty"><Bi zh="活动负责人联络资料尚未公布" en="Event contact details will be announced soon."/></p>}</section>
 {item.sample&&<p className="v15-english">原项目示例资料，非正式活动公告。 / Sample content, not an official announcement.</p>}
 </article></main>
}
