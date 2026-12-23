import {useState} from 'react';
import {useEditor} from '../../../cms/EditorContext';
import {EditButton,Field,ImageField,ModalEditor} from '../../../cms/EditorUI';
import {blankBlock,type Block} from '../../../cms/types';
import './about-layout.css';

interface Props {img:string;introText?:string;name?:string;className?:string;speach1?:string;speach2?:string;position?:string;school?:string;name2?:string;mirrored?:boolean}

export default function AdvisorSection({img,introText,name,className,speach1,speach2,position,school,mirrored}:Props){
 const ed=useEditor(),saved=ed.document.regions['about:advisor'];
 const original:Block={...blankBlock('contact'),id:'advisor',name:name||'',title:position||'',titleEn:school||'',text:(speach1||'')+(speach2||''),image:img};
 const shown=saved?.blocks.find(block=>block.kind==='contact')||original;
 const [draft,setDraft]=useState<Block|null>(null),[error,setError]=useState('');
 const update=(key:keyof Block,value:string)=>setDraft(current=>current?{...current,[key]:value}:current);
 async function save(){if(!draft)return;try{await ed.save({...ed.document,regions:{...ed.document.regions,'about:advisor':{mode:'replace',title:'学会顾问',titleEn:'Society Advisor',blocks:[draft]}}});setDraft(null);setError('')}catch(e){setError(String((e as Error).message))}}
 return <section className={`about-advisor-card${className?' '+className:''}${mirrored?' is-mirrored':''}`} aria-label={introText||'学会顾问'}>
  {ed.editing&&<div className="about-advisor-edit"><EditButton label="编辑顾问照片与资料 / Edit advisor" onClick={()=>{setDraft(structuredClone(shown));setError('')}}/></div>}
  <div className="about-advisor-copy"><span className="about-advisor-kicker">SOCIETY ADVISOR · 学会顾问</span><h2 className="about-advisor-mobile-heading">我们的学会顾问</h2><h2 className="about-advisor-desktop-name">{shown.name}</h2><p className="about-advisor-role">{shown.titleEn} · {shown.title}</p>{shown.text&&<blockquote>{shown.text}</blockquote>}</div>
  <div className="about-advisor-portrait"><span className="about-advisor-vertical-name">{shown.name}</span>{shown.image&&<img src={shown.image} alt={`${shown.name}，${shown.title}`} loading="lazy"/>}</div><p className="about-advisor-mobile-role">{shown.titleEn} · {shown.title}</p><span className="about-advisor-seal" aria-hidden="true">文</span>
  {draft&&<ModalEditor title="学会顾问" en="Society Advisor" close={()=>setDraft(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}><Field label="顾问姓名" en="Advisor name" value={draft.name} onChange={v=>update('name',v)} required/><div className="cms-field-grid"><Field label="学校" en="Institution" value={draft.titleEn} onChange={v=>update('titleEn',v)}/><Field label="职位" en="Role" value={draft.title} onChange={v=>update('title',v)}/></div><Field label="寄语" en="Quote" value={draft.text} onChange={v=>update('text',v)} multi/><ImageField label="顾问照片" en="Advisor portrait" value={draft.image} onChange={v=>update('image',v)}/>{error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setDraft(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}
 </section>;
}
