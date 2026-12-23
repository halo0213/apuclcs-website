import { createContext, useContext, useEffect, useState, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { teams } from "../teamdata";
import { MessageCircle } from "lucide-react";
import {formatPhoneDisplay} from '../../../cms/phone-format';
import {whatsappLink} from '../../../cms/types';
import {useEditor} from '../../../cms/EditorContext';
type Contact={name:string;role:string;phone:string};
const ContactContext=createContext<Contact[]>([]);
export function TeamContactProvider({slug,children}:{slug:string;children:ReactNode}){
 const [contacts,setContacts]=useState<Contact[]>([]);
 useEffect(()=>{const ctrl=new AbortController();setContacts([]);fetch("/component/team_contacts.json",{cache:"no-store",signal:ctrl.signal}).then(r=>r.ok?r.json():{}).then(data=>{if(!ctrl.signal.aborted)setContacts(Array.isArray(data[slug])?data[slug]:[])}).catch(()=>{});return()=>ctrl.abort()},[slug]);
 return <ContactContext.Provider value={contacts}>{children}</ContactContext.Provider>
}
const key=(s:string)=>String(s||"").trim().replace(/\s+/g,"").toLowerCase();
export function useTeamPhone(name:string,role:string){return useContext(ContactContext).find(c=>key(c.name)===key(name)&&key(c.role)===key(role))?.phone}
export function TeamPhone({phone}:{phone?:string}){
 if(typeof phone!=="string")return null;
 const wa=whatsappLink(phone);if(!wa)return null;
 return <a className="v14-team-phone" href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={14}/>{formatPhoneDisplay(phone)}</a>
}
export function TeamHeader({slug}:{slug:string}){
 const team=teams.find(t=>t.slug===slug);
 return <header className="v14-team-header">{slug==='drums'?<div className="clcs-drum-lockup"><img src="/logo/team/drums_logo_complete.svg" alt="亚大华文学会 二十四节令鼓队 APU CLCS 24 Festive Drum"/><div><span className="clcs-drum-parent">亚大华文学会</span><h1>二十四节令鼓队</h1><p>APU CLCS 24 Festive Drum</p></div></div>:<EditableRegion region={"team:"+slug+":title"} zh="小组名称" en="Team name" hideHeading compact initial={[{...blankBlock(),id:slug+"-title",title:team?.zh||"",titleEn:team?.en||""}]}><h1>{team?.zh}</h1><p>{team?.en}</p></EditableRegion>}</header>
}
export function TeamSectionHeading({zh,en}:{zh:string;en:string}){return <header className="v14-team-section-heading"><h2>{zh}</h2><p>{en}</p></header>}
export function TrainingPending(){return <section className="v14-team-section"><TeamSectionHeading zh="训练资讯" en="Training Information"/><p className="v14-team-pending">训练时间、地点及费用待学会确认。</p></section>}
export function CommitteePending(){return <section className="v14-team-section"><TeamSectionHeading zh="二十四节令鼓理事会" en="CLCS 24Festive Drum Group Committee"/><p className="v14-team-pending">理事名单、照片及联系方式待学会公布。</p></section>}

import { EditableRegion, EditButton, ImageField, Field, ModalEditor } from '../../../cms/EditorUI';
import {moveItem} from '../../../cms/moveItem';
import { blankBlock, type Block } from '../../../cms/types';
import CommitteeRoster,{type CommitteeSeed} from './CommitteeRoster';
export function TeamEditable({slug,section,zh,en,description,descriptionEn,committeeRows,children}:{slug:string;section:string;zh:string;en:string;description?:string;descriptionEn?:string;committeeRows?:CommitteeSeed[][];children:ReactNode}){
 const ed=useEditor();
 const [photoDraft,setPhotoDraft]=useState<Block[]|null>(null),[photoError,setPhotoError]=useState('');
 const photoRegion='team:'+slug+':photos';
 const carousel=isValidElement(children)?children as ReactElement<{items?:{img:string;title?:string;desc?:string}[];images?:string[]}>:null;
 const sourcePhotos:Block[]=(carousel?.props.items?.map((item,i)=>({...blankBlock('image'),id:slug+'-photo-'+i,title:item.title||'',text:item.desc||'',image:item.img}))||carousel?.props.images?.map((image,i)=>({...blankBlock('image'),id:slug+'-photo-'+i,image}))||[]);
 const savedPhotos=ed.document.regions[photoRegion];
 const visiblePhotos=savedPhotos?.mode==='replace'?savedPhotos.blocks.filter(block=>block.kind==='image'):sourcePhotos;
 const renderedCarousel=carousel&&section==='photos'?(carousel.props.items?cloneElement(carousel,{items:visiblePhotos.map(block=>({img:block.image,title:block.title,desc:block.text}))}):cloneElement(carousel,{images:visiblePhotos.map(block=>block.image)})):children;
 async function savePhotos(){if(!photoDraft?.length||photoDraft.some(block=>!block.image)){setPhotoError('每一张照片都要上传图片，名单至少保留一张。');return}try{await ed.save({...ed.document,regions:{...ed.document.regions,[photoRegion]:{mode:'replace',title:zh,titleEn:en,blocks:photoDraft}}});setPhotoDraft(null);setPhotoError('')}catch(e){setPhotoError(String((e as Error).message))}}
 if(section==='upcoming'&&!ed.editing&&!ed.document.regions['team:'+slug+':upcoming'])return null;
 if(section==='committee'&&committeeRows)return <div className="clcs-team-chapter" data-team-chapter={section}><CommitteeRoster region={'team:'+slug+':committee'} zh={zh} en={en} seeds={committeeRows.flat().map(person=>({...person,group:person.badgeText}))}/></div>;
 if(section==='photos'&&carousel)return <div className="clcs-team-chapter" data-team-chapter="photos">{ed.editing&&<div className="clcs-photo-edit"><EditButton label="编辑轮播照片 / Edit gallery" onClick={()=>{setPhotoDraft(structuredClone(visiblePhotos));setPhotoError('')}}/></div>}{renderedCarousel}{photoDraft&&<ModalEditor title="小组轮播照片" en="Team gallery" close={()=>setPhotoDraft(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void savePhotos()}}>{photoDraft.map((block,i)=><div className="cms-form-card" key={block.id}><strong>第 {i+1} 张照片</strong><ImageField label="照片" en="Photo" value={block.image} onChange={value=>setPhotoDraft(photoDraft.map(item=>item.id===block.id?{...item,image:value}:item))}/><Field label="照片标题（选填）" en="Caption" value={block.title} onChange={value=>setPhotoDraft(photoDraft.map(item=>item.id===block.id?{...item,title:value}:item))}/><div className="cms-inline"><button className="cms-button" type="button" disabled={i===0} onClick={()=>setPhotoDraft(moveItem(photoDraft,i,-1))}>上移 ↑</button><button className="cms-button" type="button" disabled={i===photoDraft.length-1} onClick={()=>setPhotoDraft(moveItem(photoDraft,i,1))}>下移 ↓</button><button className="cms-button" type="button" disabled={photoDraft.length===1} onClick={()=>setPhotoDraft(photoDraft.filter(item=>item.id!==block.id))}>移除</button></div></div>)}<button className="cms-button" type="button" onClick={()=>setPhotoDraft([...photoDraft,blankBlock('image')])}>新增照片 / Add photo</button>{photoError&&<p className="cms-error" role="alert">{photoError}</p>}<div className="cms-form-actions"><button className="cms-button" type="button" onClick={()=>setPhotoDraft(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}</div>;
 return <div className="clcs-team-chapter" data-team-chapter={section}><EditableRegion region={'team:'+slug+':'+section} zh={section==='extra'?'幕后花絮':zh} en={section==='extra'?'Behind the Scenes':en} initial={description?[{...blankBlock(),id:slug+'-'+section,text:description,textEn:descriptionEn||''}]:undefined}>{section==='extra'&&<TeamSectionHeading zh="幕后花絮" en="Behind the Scenes"/>}{children}{descriptionEn&&<p className="v15-team-translation">{descriptionEn}</p>}</EditableRegion></div>;
}
export function TeamStandardExtras({slug}:{slug:string}){
 const team=teams.find(t=>t.slug===slug);
 return <>
  <TeamFactFlip slug={slug}/>
  {['orchestra','drums'].includes(slug)&&<div className="clcs-team-chapter" data-team-chapter="behind"><EditableRegion region={'team:'+slug+':behind'} zh="幕后花絮" en="Behind the Scenes"><section className="v14-team-section"><TeamSectionHeading zh="幕后花絮" en="Behind the Scenes"/><p className="v14-team-pending">更多练习与演出的幕后故事即将分享。</p></section></EditableRegion></div>}
  <div className="clcs-team-chapter" data-team-chapter="join"><EditableRegion region={'team:'+slug+':join'} zh="加入我们" en="Join Us"><section className="v14-team-section"><TeamSectionHeading zh="加入我们" en="Join Us"/><p>对{team?.zh||'小组'}有兴趣？欢迎与华文学会联系，了解最新招募资讯。</p><a className="v14-team-join-link" href="mailto:apuclcs@gmail.com">联系学会 / Contact APU CLCS</a></section></EditableRegion></div>
 </>;
}

function TeamFactFlip({slug}:{slug:string}){
 const ed=useEditor(),region='team:'+slug+':facts';
 const current=ed.document.regions[region]?.blocks.filter(block=>block.kind==='text')||[];
 const facts=current.length?current:[{...blankBlock(),id:slug+'-empty',title:'有趣的小知识',text:'这组的小知识正在整理中，欢迎稍后再来看看。'}];
 const [flipped,setFlipped]=useState<string[]>([]),[draft,setDraft]=useState<Block[]|null>(null),[error,setError]=useState('');
 async function save(){if(!draft)return;try{await ed.save({...ed.document,regions:{...ed.document.regions,[region]:{mode:'replace',title:'墨趣小知',titleEn:'Little Facts',blocks:draft}}});setDraft(null);setError('')}catch(e){setError(String((e as Error).message))}}
 return <section className="clcs-team-chapter clcs-facts" data-team-chapter="facts"><TeamSectionHeading zh="墨趣小知" en="Little Facts"/>
 {ed.editing&&<EditButton label="编辑小知识 / Edit facts" onClick={()=>{setDraft(current.length?structuredClone(current):[]);setError('')}}/>}
 <div className="clcs-facts-grid">{facts.map((fact,index)=><button key={fact.id} type="button" className={'clcs-fact-card'+(flipped.includes(fact.id)?' is-flipped':'')} aria-pressed={flipped.includes(fact.id)} aria-label={`${fact.title||'小知识'}，点击翻牌`} onClick={()=>setFlipped(previous=>previous.includes(fact.id)?previous.filter(id=>id!==fact.id):[...previous,fact.id])}><span className="clcs-fact-inner"><span className="clcs-fact-face clcs-fact-front"><b className="clcs-fact-seal">{['壹','贰','叁','肆','伍'][index%5]}</b><i aria-hidden="true">竹</i><strong>{fact.title||'有趣的小知识'}</strong><small>轻触翻阅 · TAP TO REVEAL</small></span><span className="clcs-fact-face clcs-fact-back"><span>APU CLCS · LITTLE FACTS</span><strong>{fact.title||'小知识'}</strong><p>{fact.text||'小知识正在整理中。'}</p><small>轻触返回 · TAP TO RETURN</small></span></span></button>)}</div>
 {draft&&<ModalEditor title="小组小知识" en="Little Facts" close={()=>setDraft(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}>{draft.map((fact,index)=><div className="cms-form-card" key={fact.id}><Field label={`第 ${index+1} 张标题`} en="Title" value={fact.title} onChange={v=>setDraft(draft.map(b=>b.id===fact.id?{...b,title:v}:b))}/><Field label="内容" en="Fact" value={fact.text} multi onChange={v=>setDraft(draft.map(b=>b.id===fact.id?{...b,text:v}:b))}/><button type="button" className="cms-button danger" onClick={()=>setDraft(draft.filter(b=>b.id!==fact.id))}>移除</button></div>)}<button type="button" className="cms-button" onClick={()=>setDraft([...draft,blankBlock()])}>新增一张</button>{error&&<p role="alert" className="cms-error">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setDraft(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}</section>
}
