import {useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import './site-motion.css';
export default function SiteMotion(){
 const {pathname}=useLocation();
 const first=useRef(true);
 const entrance=useRef<{x:number;y:number;time:number}|null>(null);
 useEffect(()=>{
  const capture=(event:MouseEvent)=>{
   const link=event.target instanceof Element?event.target.closest('a[href]'):null;
   if(!link)return;
   const href=(link as HTMLAnchorElement).href;
   if(!href||new URL(href,location.href).origin!==location.origin)return;
   entrance.current={x:event.clientX,y:event.clientY,time:performance.now()};
  };
  document.addEventListener('click',capture,true);
  return()=>document.removeEventListener('click',capture,true);
 },[]);
 useEffect(()=>{
  if(first.current){first.current=false;return}
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const page=document.querySelector<HTMLElement>('.clcs-public-body main, .clcs-public-body .clcs-page');
  if(!page)return;
  const rect=page.getBoundingClientRect(),point=entrance.current;
  page.style.transformOrigin=point&&performance.now()-point.time<1200?`${point.x-rect.left}px ${point.y-rect.top}px`:'50% 20%';
  const animation=page.animate([{opacity:.7,transform:'scale(.975)'},{opacity:1,transform:'scale(1)'}],{duration:340,easing:'cubic-bezier(.2,.75,.3,1)'});
  return()=>animation.cancel();
 },[pathname]);
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const roots=document.querySelectorAll<HTMLElement>('.clcs-public-body main, .clcs-public-body .clcs-sized-team');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('clcs-revealed');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});
  const mark=()=>{roots.forEach(root=>root.querySelectorAll<HTMLElement>('.clcs-section,.clcs-event-tile,.clcs-directory-card,.event-card,.snap-section,.v14-team-section,.clcs-team-chapter,.v15-event-card-wrap').forEach(el=>{if(el.dataset.revealObserved)return;el.dataset.revealObserved='true';if(el.getBoundingClientRect().top<window.innerHeight*.85){el.classList.add('clcs-revealed')}observer.observe(el)}))};
  mark();const mutation=new MutationObserver(mark);roots.forEach(root=>mutation.observe(root,{childList:true,subtree:true}));
  return()=>{mutation.disconnect();observer.disconnect()};
 },[pathname]);
 return null;
}
