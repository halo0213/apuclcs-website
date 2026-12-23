type EventLike = { id:string; date:string; endDate?:string; category:string; team?:string; ongoing?:boolean };

export function localDay(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const get=(type:string)=>parts.find(p=>p.type===type)?.value||'';
  return get('year')+'-'+get('month')+'-'+get('day');
}

function eventDays(item:EventLike){
  return [...item.date.matchAll(/(\d{4})\s*(?:-|\/|年)\s*(\d{1,2})\s*(?:-|\/|月)\s*(\d{1,2})/g)]
    .map(m=>{const y=Number(m[1]),month=Number(m[2]),day=Number(m[3]);const d=new Date(Date.UTC(y,month-1,day));return d.getUTCFullYear()===y&&d.getUTCMonth()+1===month&&d.getUTCDate()===day?`${m[1]}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`:''})
    .filter(Boolean);
}
export function firstEventDay(item:EventLike){return eventDays(item)[0]||''}
export function lastEventDay(item:EventLike){return (item.endDate?eventDays({...item,date:item.endDate}).at(-1):'')||eventDays(item).at(-1)||''}
export type ActivityStatus='ongoing'|'upcoming'|'past'|'undated';
export function activityStatus(item:EventLike,today=localDay()):ActivityStatus{
 const first=firstEventDay(item),last=lastEventDay(item);
 if(!first||!last)return item.ongoing?'ongoing':'undated';
 if(first>today)return 'upcoming';
 if(last<today)return 'past';
 return 'ongoing';
}
export function groupSocietyActivities<T extends EventLike>(items:T[],today=localDay()){
 const activities=items.filter(item=>!item.team);
 return {
  ongoing:activities.filter(item=>activityStatus(item,today)==='ongoing').sort((a,b)=>lastEventDay(a).localeCompare(lastEventDay(b))),
  upcoming:activities.filter(item=>['upcoming','undated'].includes(activityStatus(item,today))).sort((a,b)=>(firstEventDay(a)||'9999').localeCompare(firstEventDay(b)||'9999')),
  past:activities.filter(item=>activityStatus(item,today)==='past').sort(byNewest),
 };
}

function byNewest(a:EventLike,b:EventLike){return lastEventDay(b).localeCompare(lastEventDay(a)) || b.id.localeCompare(a.id)}
export function eventPhase(item:EventLike,today=localDay()){
 const end=lastEventDay(item);return !end?'undated':end>=today?'current':'past';
}

export function selectDashboardEvents<T extends EventLike>(items:T[],today:string){
  const activities=items.filter(item=>item.category==='活动');
  const latest=[...activities].sort(byNewest).slice(0,4);
  const current=activities.filter(item=>eventPhase(item,today)==='current')
    .sort((a,b)=>lastEventDay(a).localeCompare(lastEventDay(b)) || a.id.localeCompare(b.id));
  const slides=current.length?current:[...activities].sort(byNewest).slice(0,3);
  return {latest,slides};
}
