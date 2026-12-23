import { useEffect, useRef, useState } from "react";
import { Search, X, ArrowUpRight, Trophy, Crown } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import "./leaderboard.css";
import "./member-scroll.css";
import { EditableRegion } from "../../cms/EditorUI";
type Identity={id:string;name:string;englishName:string;tpDisplay:string};
type Ranked=Identity & {rank:number;bod:number;activity:number;active:number;group:number;total:number;raw:number;rawBod:number;rawActive:number;rawGroup:number;count:number};
type Result={rows:Ranked[];maximum:number;maxima:{bod:number;activity:number;active:number;group:number};period:string;periods:string[];source:string;asOf:string};
type History={eventCode:string;eventName:string;eventNameEN:string;eventDate:string;role:string;kind:string;score:number;verified:boolean;periods:string[]};
type Profile=Identity & {rank:Ranked|null;records:History[]};
const dimensions=[["理事","bod",20,"#7797c0"],["活动","activity",45,"#c9a05d"],["活跃","active",15,"#65a59e"],["小组","group",20,"#a08ac8"]] as const;
async function get<T>(url:string,signal?:AbortSignal):Promise<T>{
 if(import.meta.env.VITE_STATIC_PREVIEW){
  const r=await fetch('/preview-members.json',{signal});const sample=await r.json();
  const route=new URL(url,window.location.origin),period=route.searchParams.get('period')||'all';
  if(route.pathname==='/api/leaderboard')return sample.leaderboards[period] as T;
  if(route.pathname==='/api/members/search'){
   const q=(route.searchParams.get('q')||'').trim().toLowerCase();
   return {rows:(sample.search[period]||[]).filter((person:Match)=>(person.name+' '+person.englishName+' '+person.tpDisplay).toLowerCase().includes(q)),period} as T;
  }
  if(route.pathname.startsWith('/api/members/'))return sample.profiles[period]?.[decodeURIComponent(route.pathname.split('/').at(-1)||'')] as T;
 }
 const r=await fetch(url,{signal,cache:'no-store'});const b=await r.json();if(!r.ok)throw new Error(b.error||'无法加载数据库');return b as T;
}
function useLeaderboard(period:string){const [data,setData]=useState<Result|null>(null);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
 useEffect(()=>{const ctrl=new AbortController();let running=false;async function refresh(){if(running)return;running=true;try{const d=await get<Result>("/api/leaderboard"+(period?("?period="+encodeURIComponent(period)):""),ctrl.signal);if(!ctrl.signal.aborted){setData(d);setError("")}}catch(e){if(!ctrl.signal.aborted)setError(e instanceof Error?e.message:"数据库无法读取")}finally{running=false;if(!ctrl.signal.aborted)setLoading(false)}}setLoading(true);setData(null);refresh();const timer=window.setInterval(refresh,30000);return()=>{ctrl.abort();window.clearInterval(timer)}},[period]);
 return {data,error,loading}
}
const number=(v:number)=>Number.isInteger(v)?String(v):v.toFixed(1);
const label=(s:string)=>s==="all"?"总年度 / All years":s+" 年度";
function Top({rows,onSelect}:{rows:Ranked[];onSelect?:(r:Ranked)=>void}){
 const placements=rows.length===3&&rows[0].rank!==rows[1].rank?[rows[1],rows[0],rows[2]]:rows;
 const tied=rows.some((r,i)=>rows.some((other,j)=>i!==j&&other.rank===r.rank));
 return <div className="v18-arena" aria-label="前三名颁奖台 / Top three podium">
  <div className="v18-performance">
   <div className={'v18-podium count-'+rows.length}>
   {placements.map(r=>{
    const shared=rows.filter(p=>p.rank===r.rank).length>1;
    const rankLabel=(shared?'并列第':'第')+' '+r.rank+' 名';
    const content=<><span className="v18-spotlight" aria-hidden="true"/><span className="v24-dragon" aria-hidden="true"/><span className="v18-rank-tag">{r.rank===1&&<Crown strokeWidth={1.6} aria-hidden="true"/>}{rankLabel}</span>
     <span className="v18-avatar" aria-hidden="true">{r.name[0]}</span>
     <span className="v18-winner-name">{r.name}</span><small className="v18-tp">{r.tpDisplay||'—'}</small>
     <span className="v18-score"><strong>{number(r.total)}</strong><small>分</small></span><small className="v18-pct">{r.total.toFixed(2)}%</small>
     <span className="v18-platform" aria-hidden="true"><strong>{['🥇','🥈','🥉'][r.rank-1]||r.rank}</strong></span></>;
    const cls='v18-winner rank-'+Math.min(3,r.rank);
    return onSelect?<button type="button" key={r.id} className={cls} onClick={()=>onSelect(r)} aria-label={'查看 '+r.name+'，'+rankLabel}>{content}</button>:<Link viewTransition key={r.id} className={cls} to={'/members?view=leaderboard&member='+encodeURIComponent(r.id)} aria-label={'查看 '+r.name+'，'+rankLabel}>{content}</Link>;
   })}
   </div>
  </div>
  {tied&&<p className="v18-tie-note">同名次 · 同等荣誉 / Equal rank, equal recognition</p>}
 </div>
}
function Ring({value,max,color,label:description}:{value:number;max:number;color:string;label:string}){return <span className="v11-ring" style={{background:`conic-gradient(${color} ${value/max*100}%, var(--v11-ring-track) 0)`}} title={description+" "+value.toFixed(2)+" / "+max}><span>{number(value)}</span></span>}
function Modal({id,period,close}:{id:string;period:string;close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);const closingTimer=useRef<number|undefined>(undefined);const [closing,setClosing]=useState(false);const [person,setPerson]=useState<Profile|null>(null);const [error,setError]=useState("");const [tab,setTab]=useState("EVENT");
 useEffect(()=>{ref.current?.showModal();const ctrl=new AbortController();get<Profile>('/api/members/'+encodeURIComponent(id)+'?period='+encodeURIComponent(period),ctrl.signal).then(setPerson).catch(e=>{if(!ctrl.signal.aborted)setError(String(e.message))});return()=>ctrl.abort()},[id,period]);
 useEffect(()=>()=>window.clearTimeout(closingTimer.current),[]);
 function rollClose(){if(closing)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){close();return}setClosing(true);closingTimer.current=window.setTimeout(close,420)}
 const r=person?.rank;const histories=person?.records.filter(h=>tab==="TEAM"?["TEAM","ACTIVE","MEMBERSHIP"].includes(h.kind):h.kind===tab)||[];
 return <dialog ref={ref} className="v11-modal v11-scroll-modal" data-closing={closing} onCancel={e=>{e.preventDefault();rollClose()}} onClick={e=>{if(e.target===e.currentTarget)rollClose()}} aria-label="会员个人资料"><div className="v11-modal-body"><div className="v11-modal-header"><h2>会员资料</h2><button className="v11-close" onClick={rollClose} aria-label="关闭">×</button></div>
 {error?<p role="alert">{error}</p>:!person?<p>正在读取会员资料…</p>:<>
 <div className="v11-profile-header"><span className="v11-avatar">{person.name[0]}</span><div><h2>{person.name}</h2><p>{person.englishName}</p><p className="v14-tp">{person.tpDisplay||"—"}</p><small>{r?`${label(period)} · 第 ${r.rank} 名`:"尚未上榜"}</small></div><div className="v11-profile-score"><strong>{r?number(r.total):"—"}</strong><small>{r?r.total.toFixed(2)+"%":"未评分"}</small></div></div>
 {r&&<div className="v11-profile-stats">{dimensions.map(([title,key,max,color])=><div key={key}><Ring value={r[key]} max={max} color={color} label={title}/><strong>{title}</strong><small>{number(r[key])} / {max} 分</small><small>{(r[key]/max*100).toFixed(1)}%</small></div>)}</div>}
 <div className="v11-history-heading"><h3>个人履历</h3>{r&&<span>{r.raw} 活动积分 · {r.count} 项活动</span>}</div>
 <div className="v11-tabs">{[["EVENT","活动纪录"],["BOD","理事纪录"],["TEAM","小组纪录"]].map(([key,name])=><button key={key} className={tab===key?"active":""} onClick={()=>setTab(key)}>{name}</button>)}</div>
 <div className="v11-history">{histories.length?histories.map((h,i)=><div key={h.eventCode+h.role+i}><span><strong>{h.eventName}</strong><small>{h.periods.join(" · ")||"年度未核实"}{!h.verified?" · 活动编号待核对":""}</small></span><span>{h.role}</span></div>):<p>暂无此类纪录。</p>}</div>
 <p className="v11-note">榜单仅展示贡献相关履历。完整个人资料及文凭领取状态由授权管理员查看。</p>
 </>}</div></dialog>
}
export function LeaderboardPreview(){const {data,error,loading}=useLeaderboard("all");return <section className="v11-leader v11-preview v16-preview"><div className="v11-stage v16-stage v18-stage"><div className="v11-heading"><div className="v16-stage-title"><Trophy size={22} strokeWidth={1.6} aria-hidden="true"/><div><h3>年度贡献榜</h3><p>Annual Contribution Leaderboard</p></div></div><span className="v16-period">{data?label(data.period):"读取榜单"}{data?.source==="demo"&&<small>演示数据</small>}</span></div>{error?<p className="v14-status">{error}</p>:loading||!data?<p className="v14-status">正在读取…</p>:data.rows.length?<Top rows={data.rows.slice(0,3)}/>:<p className="v14-status">暂无排名</p>}<Link viewTransition className="v11-action v16-all" to="/members?view=leaderboard&year=all">查看完整榜单 <ArrowUpRight size={16}/></Link></div></section>}
type Match=Identity & {ranked:Ranked|null};
function MemberRow({person,select}:{person:Match;select:(id:string)=>void}){
 const r=person.ranked;
 return <button className="v11-row v11-member-row" onClick={()=>select(person.id)} aria-label={"查看"+person.name+"的个人资料"}><strong>{r?(["🥇","🥈","🥉"][r.rank-1]||String(r.rank).padStart(2,"0")):"—"}</strong><span className="v11-name"><span className="v11-avatar">{person.name[0]}</span><span className="v14-identity"><strong>{person.name}</strong><small className="v14-tp">{person.tpDisplay||"—"}</small>{person.englishName&&person.englishName!==person.name&&<small className="v14-english">{person.englishName}</small>}</span></span>{dimensions.map(([title,key,max,color])=><span className="v12-row-stat" key={key}>{r?<Ring value={r[key]} max={max} color={color} label={title}/>:<span className="v11-ring v14-unranked"><span>—</span></span>}<small>{title}</small></span>)}<span className="v11-total"><strong>{r?number(r.total):"—"}</strong><small>{r?r.total.toFixed(2)+"%":"未上榜"}</small></span></button>
}
export default function MembersPage(){
 const [params,setParams]=useSearchParams();
 const year=params.get("year")||"all";
 const period=year;
 const [query,setQuery]=useState("");
 const [limit,setLimit]=useState(50);
 useEffect(()=>setLimit(50),[year]);
 const [selected,setSelected]=useState<string|null>(params.get("member"));
 const {data,error,loading}=useLeaderboard(period);
 const [matches,setMatches]=useState<Match[]>([]);
 const [searching,setSearching]=useState(false);
 const [searchError,setSearchError]=useState("");
 const [searchKey,setSearchKey]=useState("");
 const q=query.trim();
 const requestedKey=(data?.period||"")+"|"+q;
 useEffect(()=>{
  if(!q||!data?.period||loading){return}
  const ctrl=new AbortController();setSearching(true);setSearchError("");
  const timer=window.setTimeout(async()=>{try{
   const result=await get<{rows:Match[]}>("/api/members/search?period="+encodeURIComponent(data.period)+"&q="+encodeURIComponent(q),ctrl.signal);
   if(!ctrl.signal.aborted){setMatches(result.rows);setSearchKey(requestedKey)}
  }catch(e){if(!ctrl.signal.aborted){setSearchError(e instanceof Error?e.message:"搜寻失败");setSearchKey(requestedKey)}}finally{if(!ctrl.signal.aborted)setSearching(false)}},220);
  return()=>{ctrl.abort();window.clearTimeout(timer)};
 },[q,data?.period,data?.asOf,requestedKey,loading]);
 function select(id:string){setSelected(id)}
 function closeProfile(){setSelected(null);if(params.has("member")){const next=new URLSearchParams(params);next.delete("member");setParams(next,{replace:true})}}

 const visible:Match[]=q?(searchKey===requestedKey?matches:[]):(data?.rows||[]).map(r=>({...r,ranked:r}));
 const waiting=loading||!!q&&(searching||searchKey!==requestedKey);
 return <main className="clcs-page v11-leader">
 <header className="v14-member-heading"><div><h1>会员中心</h1><p>Member Centre</p></div></header>
 <section className="v11-stage v16-stage v18-stage"><div className="v11-heading"><div><h2>{year==="all"?"总年度贡献榜":"年度贡献榜"}</h2><p>Contribution Leaderboard</p><p>{data?.source==="demo"?"设计演示 · 虚构会员资料":year==="all"?"所有年度累计贡献":"根据所选年度贡献计算"}</p></div><label className="v11-year">学年 / Year<select aria-label="学年 / Year" value={year||data?.period||""} onChange={e=>{const next=new URLSearchParams(params);next.delete("scope");next.set("year",e.target.value);next.delete("member");setSelected(null);setParams(next)}}>{!data&&<option value={year}>{year?label(year):"读取中 / Loading"}</option>}{data?.periods.filter(x=>x!=="all").map(x=><option key={x} value={x}>{label(x)}</option>)}{(data||year!=="all")&&<option value="all">总年度 / All years</option>}</select></label></div>

 {error?<p role="alert">{error}</p>:loading||!data?<p className="v14-status">正在读取会员资料库…</p>:data.rows.length?<Top rows={data.rows.slice(0,3)} onSelect={r=>select(r.id)}/>:<p className="v14-status">暂无有效贡献纪录。</p>}
 </section>
 <section className="v11-panel"><div className="v11-panel-header"><h2>{q?"会员查询":"贡献排名"}</h2>{data&&<span>{data.rows.length} 位上榜会员</span>}</div>
 <div className="v14-search-wrap"><Search size={20} aria-hidden="true"/><input type="search" className="v11-search" aria-label="搜索中文名字、英文名字或 TP Number" placeholder="中文名字 / 英文名字 / TP Number" value={query} maxLength={100} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="清除搜索"><X size={16}/></button>}</div>
 {error?<p role="alert">{error}</p>:waiting?<p className="v14-status">正在读取…</p>:q&&searchError?<p role="alert">{searchError}</p>:<><div className="v11-legend">{dimensions.map(([title,,max,color])=><span key={title}><i style={{background:color}}/>{title} {max}%</span>)}</div><div className="v11-row v11-list-header"><span>排名</span><span>会员</span>{dimensions.map(([title])=><span key={title}>{title}</span>)}<span>总分</span></div>{(q?visible:visible.slice(0,limit)).map(person=><MemberRow key={person.id} person={person} select={select}/>)}{!visible.length&&<p className="v14-status">没有符合条件的会员。</p>}{!q&&visible.length>limit&&<button type="button" className="v11-action" onClick={()=>setLimit(current=>current+100)}>更多 · 再显示 {Math.min(100,visible.length-limit)} 位</button>}</>}</section>
 <EditableRegion region="members:information" zh="会员中心说明" en="Member Centre Information"/><section className="v11-panel"><details><summary>贡献评分规则</summary><p>华文学会理事 20%、活动贡献 45%、年度活跃会员 15%、小组职位 20%。四项原始积分均不设人为上限，每项以所选范围全体会员的实际最高积分为基准，换算为对应权重；同一活动只计算最高身份，同一年度理事及活跃记录取最高值。查询不影响原始排名。{year==="all"?"总年度累计各学年的有效记录。":""}</p>{data&&<p className="v14-status">最高原始积分：理事 {data.maxima.bod} · 活动 {data.maxima.activity} · 活跃 {data.maxima.active} · 小组 {data.maxima.group}</p>}</details></section>
 {selected&&data&&<Modal key={selected+data.period} id={selected} period={data.period} close={closeProfile}/>}
 </main>
}
