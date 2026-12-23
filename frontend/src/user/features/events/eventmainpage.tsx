import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Search,ArrowUpRight} from 'lucide-react';
import {useAnnouncements,type Announcement} from '../announcements';
import {EventEdit} from '../../../cms/EventEditor';
import {Bi} from '../../../cms/EditorUI';
import {eventDateLabel,type ContentEvent} from '../../../cms/types';
import {activityStatus,groupSocietyActivities,localDay,type ActivityStatus} from '../event-selection';
import '../notifications.css';
import './event-groups.css';

const statusText:Record<ActivityStatus,string>={ongoing:'进行中',upcoming:'即将举行',past:'已结束',undated:'日期待公布'};
export function EventTile({event,events}:{event:Announcement;events:ContentEvent[]}){const status=activityStatus(event);return <div className="v15-event-card-wrap"><Link viewTransition to={event.to} className="v15-event-card">{event.poster?<div className="v15-event-card-image"><div className="v15-event-card-backdrop" style={{backgroundImage:`url(${JSON.stringify(event.poster)})`}} aria-hidden="true"/><img src={event.poster} alt={event.title} loading="lazy"/></div>:<div className="v15-event-card-image empty">APU CLCS</div>}<div className="v15-event-card-copy"><small>{eventDateLabel(event)||'日期待公布 / TBA'}<span className="v15-event-phase"> · {statusText[status]}</span>{event.sample?' · 示例 / Sample':''}</small><h3>{event.title}</h3><p>{event.titleEn}</p><ArrowUpRight size={19}/></div></Link><EventEdit event={event} events={events}/></div>}
function EventGroup({title,en,kind,items,events}:{title:string;en:string;kind:string;items:Announcement[];events:ContentEvent[]}){
 if(!items.length)return null;
 return <section className={'clcs-event-group clcs-event-group--'+kind} aria-labelledby={'event-group-'+kind}><header><div><span>APU CLCS · EVENTS</span><h2 id={'event-group-'+kind}>{title}</h2><p>{en}</p></div><strong>{String(items.length).padStart(2,'0')}</strong></header><div className="v15-event-grid">{items.map(event=><EventTile key={event.id} event={event} events={events}/>)}</div></section>;
}
export default function EventPage(){
 const {items,events}=useAnnouncements(),[query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[today,setToday]=useState(localDay);
 useEffect(()=>{const timer=window.setInterval(()=>setToday(localDay()),60000);return()=>window.clearInterval(timer)},[]);
 const searched=items.filter(event=>(event.title+' '+event.titleEn).toLowerCase().includes(query.trim().toLowerCase()));
 const groups=groupSocietyActivities(searched,today);
 useEffect(()=>{if(filter==='ongoing'&&!groups.ongoing.length)setFilter('all')},[filter,groups.ongoing.length]);
 const show=(kind:string)=>filter==='all'||filter===kind;
 const count=(show('ongoing')?groups.ongoing.length:0)+(show('upcoming')?groups.upcoming.length:0)+(show('past')?groups.past.length:0);
 return <main className="clcs-page v15-events"><div className="v15-page-header"><h1><Bi zh="学会活动" en="Events"/></h1><EventEdit events={events} label="新增活动 / Add event" goToDetail/></div><div className="v15-event-filter"><label><Search size={18}/><input placeholder="搜索活动 / Search events" value={query} onChange={e=>setQuery(e.target.value)}/></label><select aria-label="活动筛选 / Filter" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">全部 / All</option>{groups.ongoing.length>0&&<option value="ongoing">正在进行中 / Ongoing</option>}<option value="upcoming">即将举行 / Upcoming</option><option value="past">历史活动 / Past</option></select></div>
 {show('ongoing')&&<EventGroup title="正在进行中" en="Happening Now" kind="ongoing" items={groups.ongoing} events={events}/>}
 {show('upcoming')&&<EventGroup title="即将举行" en="Upcoming Events" kind="upcoming" items={groups.upcoming} events={events}/>}
 {show('past')&&<EventGroup title="历史活动" en="Past Events" kind="past" items={groups.past} events={events}/>}
 {!count&&<p className="clcs-empty">暂无符合条件的活动 / No matching events</p>}</main>;
}
