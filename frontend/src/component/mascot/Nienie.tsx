import {useEffect,useRef,useState,type CSSProperties,type FormEvent} from 'react';
import {Link,useLocation} from 'react-router-dom';
import './nienie.css';

type ChatLink={label:string;url:string};
type Message={role:'user'|'assistant';content:string;links?:ChatLink[]};
const INTRO='欢迎来到亚太科技大学华文学会！我是你的小领航员捏捏～想找活动、小组，还是想聊聊天？轻轻点我，我会挥挥魔法棒帮你找答案！';
const LINES=[
 '嗯？你在找我吗？✨','今天也要闪闪发光喔！','偷偷告诉你，我的魔法棒会指路。','你点我一下，我开心一下！','咻！送你一颗小星星。',
 '别急，精彩的内容在下面呢。','我已经准备好陪你逛啦！','今天的你，运气值加一！','学会的故事，越看越有趣。','你听见鼓声了吗？咚咚！',
 '遇到问题就叫捏捏！','先喝口水，我们慢慢看。','让我看看有什么新鲜事！','这页的秘密，你发现了吗？','小组里说不定有你的舞台！',
 '魔法棒转一圈，快乐多一点。','哇，你又来找我玩啦！','往下一滑，还有惊喜呢。','送你一份勇气，去试试新活动！','捏捏在这里，不会走丢的。'
];
export default function Nienie(){
 const {pathname}=useLocation();
 const [open,setOpen]=useState(false),[bubble,setBubble]=useState(''),[intro,setIntro]=useState(false),[push,setPush]=useState(false),[input,setInput]=useState(''),[messages,setMessages]=useState<Message[]>([]),[busy,setBusy]=useState(false);
 const [spark,setSpark]=useState<{x:number;y:number;startX:number;startY:number;id:number}|null>(null);
 const said=useRef(0),bubbleTimer=useRef<number|undefined>(undefined),list=useRef<HTMLDivElement>(null),sprite=useRef<HTMLButtonElement>(null);
 function speak(line:string,duration=4300){setBubble(line);window.clearTimeout(bubbleTimer.current);bubbleTimer.current=window.setTimeout(()=>setBubble(''),duration)}
 useEffect(()=>{
  let disposed=false,observer:MutationObserver|null=null,flight:Animation|null=null;
  function launch(){
   if(disposed)return;
   const el=sprite.current;if(!el)return;
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){speak(INTRO,7500);return}
   setIntro(true);
   const box=el.getBoundingClientRect(),ox=box.left+box.width/2,oy=box.top+box.height/2;
   const cx=window.innerWidth*.5,cy=window.innerHeight*.48,rx=window.innerWidth*.43,ry=window.innerHeight*.38;
   const angle=Math.atan2((oy-cy)/ry,(ox-cx)/rx),steps=64;
   const orbit=Array.from({length:steps+1},(_,index)=>{
    const theta=angle+2*Math.PI*index/steps,x=cx+rx*Math.cos(theta),y=cy+ry*Math.sin(theta);
    return {offset:.06+index/steps*.88,transform:`translate3d(${x-ox}px,${y-oy}px,0) rotate(${-index/steps*360}deg) scale(${1+.07*Math.sin(index/steps*Math.PI*4)})`,opacity:1};
   });
   flight=el.animate([{offset:0,transform:'translate3d(0,0,0)',opacity:0},...orbit,{offset:1,transform:'translate3d(0,0,0) rotate(-360deg)',opacity:1}],{duration:2800,easing:'linear'});
   void flight.finished.then(()=>{if(!disposed){setIntro(false);speak(INTRO,7500)}}).catch(()=>{});
  }
  if(document.querySelector('.clcs-splash')){
   observer=new MutationObserver(()=>{if(!document.querySelector('.clcs-splash')){observer?.disconnect();requestAnimationFrame(launch)}});
   observer.observe(document.body,{childList:true,subtree:true});
  }else requestAnimationFrame(launch);
  return()=>{disposed=true;observer?.disconnect();flight?.cancel()};
 },[]);
 useEffect(()=>{list.current?.scrollTo({top:list.current.scrollHeight,behavior:'smooth'})},[messages,open]);
 useEffect(()=>{
  let prev=window.scrollY,pushing=false;let flight:Animation|null=null;
  function scrolled(){const now=window.scrollY;if(now>prev+20&&!open&&!intro&&!pushing&&sprite.current){
   const el=sprite.current,box=el.getBoundingClientRect(),lift=Math.max(120,box.top-Math.max(110,window.innerHeight*.19));
   pushing=true;setPush(true);
   flight=el.animate([{transform:'translate3d(0,0,0) rotate(-3deg)',offset:0},{transform:`translate3d(-34px,-${lift}px,0) rotate(-16deg) scale(1.08)`,offset:.47},{transform:`translate3d(-34px,-${lift-18}px,0) rotate(9deg) scale(.95)`,offset:.59},{transform:`translate3d(-34px,-${lift}px,0) rotate(-8deg) scale(1.05)`,offset:.72},{transform:'translate3d(0,0,0) rotate(0deg)',offset:1}],{duration:1120,easing:'ease-in-out'});
   void flight.finished.then(()=>{pushing=false;setPush(false)}).catch(()=>{});
  }prev=now}
  window.addEventListener('scroll',scrolled,{passive:true});return()=>{window.removeEventListener('scroll',scrolled);flight?.cancel()};
 },[open,intro]);
 useEffect(()=>{
  function magic(e:MouseEvent){const target=e.target;if(!(target instanceof Element))return;const link=target.closest('a[href]');if(!link||!link.closest('.clcs-public-body'))return;const rect=link.getBoundingClientRect(),origin=sprite.current?.getBoundingClientRect();setSpark({x:Math.min(rect.left+rect.width/2,window.innerWidth-32),y:Math.min(rect.top+rect.height/2,window.innerHeight-32),startX:origin?origin.left+origin.width/2:window.innerWidth-65,startY:origin?origin.top+origin.height/2:window.innerHeight-155,id:Date.now()})}
  document.addEventListener('click',magic,true);return()=>document.removeEventListener('click',magic,true)
 },[]);
 useEffect(()=>{if(!spark)return;const t=window.setTimeout(()=>setSpark(null),380);return()=>window.clearTimeout(t)},[spark]);
 useEffect(()=>{setOpen(false)},[pathname]);
 async function send(e:FormEvent){e.preventDefault();const question=input.trim();if(!question||busy)return;const history=messages.slice(-8);setMessages(v=>[...v,{role:'user',content:question}]);setInput('');setBusy(true);const start=performance.now();
  try{const response=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:question,history})});const data=await response.json();if(!response.ok)throw Error(data.error||'讯号暂时不稳定');await new Promise(resolve=>window.setTimeout(resolve,Math.max(0,850-(performance.now()-start))));setMessages(v=>[...v,{role:'assistant',content:data.reply,links:Array.isArray(data.links)?data.links.filter((link:ChatLink)=>typeof link.label==='string'&&/^\/(?:events|announcements|teams|merch|about|drums)(?:\/[a-z0-9_-]+)?$/i.test(link.url)).slice(0,5):[]}])}
  catch(e){setMessages(v=>[...v,{role:'assistant',content:e instanceof Error?e.message:'哎呀，稍后再试试～'}])}finally{setBusy(false)}
 }
 function sayRandom(){const line=LINES[said.current%LINES.length];said.current+=1;speak(line)}
 return <aside className="nienie" aria-label="捏捏小领航员">
  {spark&&<span key={spark.id} className="nienie-spark" style={{left:spark.x,top:spark.y,'--from-x':`${spark.startX-spark.x}px`,'--from-y':`${spark.startY-spark.y}px`} as CSSProperties} aria-hidden="true"/>}
  {bubble&&!open&&<div className="nienie-bubble" role="status">{bubble}</div>}
  <button ref={sprite} className={`nienie-character ${intro?'nienie-intro':''} ${push?'nienie-push':''}`} type="button" onClick={sayRandom} aria-label="和捏捏打招呼"><img src="/mascot/nienie.png" alt=""/></button>
  <button className="nienie-home" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="nienie-chat"><span aria-hidden="true">✦</span> 捏捏的小家</button>
  {open&&<section className="nienie-chat" id="nienie-chat" aria-label="与捏捏聊天"><header><img src="/mascot/nienie.png" alt=""/><div><strong>捏捏</strong><small>你的学会小领航员</small></div><button type="button" onClick={()=>setOpen(false)} aria-label="关闭聊天">×</button></header><div className="nienie-messages" ref={list} aria-live="polite"><p className="nienie-message assistant">嗨嗨！我是捏捏～想问近期活动、七大小组，还是聊点别的？</p>{messages.map((m,i)=><div key={i} className={`nienie-message ${m.role}`}><p>{m.content}</p>{m.links?.length?<nav aria-label="捏捏推荐的页面">{m.links.map(link=><Link key={link.url} to={link.url}>{link.label} ↗</Link>)}</nav>:null}</div>)}{busy&&<p className="nienie-message assistant">让我看看学会的资料… ✨</p>}</div><form onSubmit={send}><input type="text" maxLength={1000} value={input} onChange={e=>setInput(e.target.value)} placeholder="发消息给捏捏…" aria-label="发消息给捏捏"/><button type="submit" disabled={!input.trim()||busy}>发送</button></form></section>}
 </aside>;
}
