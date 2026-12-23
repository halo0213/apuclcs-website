import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Archive, MessageCircle, Plus, RotateCcw, Trash2} from 'lucide-react';
import {useEditor} from '../../../cms/EditorContext';
import {Bi, BlockList, EditButton, Field, ImageField, ModalEditor} from '../../../cms/EditorUI';
import {moveItem} from '../../../cms/moveItem';
import {blankBlock,makeId,whatsappLink,type Block} from '../../../cms/types';
import {PhoneParts} from '../../../cms/StructuredFields';
import {RolePresetField} from '../../../cms/RolePresetField';
import {formatPhoneDisplay} from '../../../cms/phone-format';
import dragonFrame from '../../../assets/img/BOD/gold.png';
import {visiblePeople,rosterRows} from './committee-layout';
import {startNewCommitteeTerm,undoCommitteeTurnover} from './committee-turnover';
import './committee-roster.css';

export type CommitteeSeed={name:string;nameEn?:string;photoUrl?:string;badgeText:string;roleEn?:string;group?:string;phone?:string};
const fromSeed=(member:CommitteeSeed,index:number):Block=>({
 ...blankBlock('contact'),id:`legacy-${index}`,name:member.name,nameEn:member.nameEn||'',
 title:member.badgeText,titleEn:member.roleEn||'',text:member.group||member.badgeText,
 image:member.photoUrl||'',phone:member.phone||'',
});
const fresh=()=>({...blankBlock('contact'),title:'成员',text:'成员'});

export default function CommitteeRoster({region,zh,en,seeds,archiveId}:{region:string;zh:string;en:string;seeds:CommitteeSeed[];archiveId?:string}){
 const ed=useEditor(),archive=archiveId?ed.document.committeeArchives?.find(item=>item.id===archiveId):undefined;
 const saved=archiveId?archive?.roster:ed.document.regions[region];
 const savedPeople=saved?.blocks.filter(b=>b.kind==='contact')||[];
 const people=visiblePeople(!archiveId&&(!saved||(saved.mode==='append'&&savedPeople.length===0))?seeds.map(fromSeed):savedPeople);
 const extras=saved?.blocks.filter(b=>b.kind!=='contact')||[];
 const [draft,setDraft]=useState<Block[]|null>(null),[selected,setSelected]=useState<string|null>(null),[error,setError]=useState('');
 const [turnover,setTurnover]=useState(false),[term,setTerm]=useState(''),[turnoverError,setTurnoverError]=useState('');
 const latestArchive=ed.document.committeeArchives?.filter(item=>item.region===region).at(-1);
 const canUndo=!archiveId&&!!latestArchive&&!!saved&&saved.mode==='replace'&&saved.blocks.length===0;
 const groups=new Map<string,Block[]>();
 const teamRoster=region.startsWith('team:');
 people.forEach(person=>{const label=teamRoster?(/^(小组组长|副组长|副?队长|副?团长|秘书|财政)/.test(person.title.trim())?'决策层':'理事'):(person.text.trim()||person.title.trim()||'成员');groups.set(label,[...(groups.get(label)||[]),person])});
 const open=(id?:string)=>{setDraft(structuredClone(people));setSelected(id||people[0]?.id||null);setError('')};
 const update=(id:string,key:keyof Block,value:string)=>setDraft(current=>current?.map(p=>p.id===id?{...p,[key]:value}:p)||null);
 const updateRole=(id:string,title:string,titleEn:string)=>setDraft(current=>current?.map(p=>p.id===id?{...p,title,titleEn,text:p.text==='成员'?title:p.text}:p)||null);
 const add=()=>{const p=fresh();setDraft(current=>[...(current||[]),p]);setSelected(p.id)};
 const remove=(id:string)=>{setDraft(current=>{const next=(current||[]).filter(p=>p.id!==id);setSelected(next[0]?.id||null);return next})};
 async function save(){if(!draft)return;if(draft.some(p=>!p.name.trim()&&!p.nameEn.trim())){setError('请填写每位成员的姓名 / Enter a name for every member');return}
  const updated={mode:'replace' as const,title:zh,titleEn:en,blocks:[...draft,...extras]};
  try{await ed.save(archiveId?{...ed.document,committeeArchives:(ed.document.committeeArchives||[]).map(item=>item.id===archiveId?{...item,roster:updated}:item)}:{...ed.document,regions:{...ed.document.regions,[region]:updated}});setDraft(null)}catch(e){setError(String((e as Error).message))}}
 async function startTurnover(){try{const next=startNewCommitteeTerm(ed.document,region,zh,en,[...people,...extras],term,makeId(),new Date().toISOString());await ed.save(next);setTurnover(false);setTerm('');setTurnoverError('')}catch(e){setTurnoverError(String((e as Error).message))}}
 async function undoTurnover(){if(!latestArchive)return;try{await ed.save(undoCommitteeTurnover(ed.document,latestArchive.id));setTurnoverError('')}catch(e){setTurnoverError(String((e as Error).message))}}
 const active=draft?.find(p=>p.id===selected);
 return <section className="dragon-roster" aria-label={zh}>
  {ed.editing&&<div className="dragon-roster-admin"><EditButton label={archiveId?'编辑历届名单 / Edit archived roster':'编辑理事名单 / Edit committee'} onClick={()=>open()}/><EditButton add label="新增成员 / Add member" onClick={()=>{const p=fresh();setDraft([...structuredClone(people),p]);setSelected(p.id);setError('')}}/>{!archiveId&&<button className="cms-button" type="button" onClick={()=>{setTurnover(true);setTurnoverError('')}}><Archive size={16}/>换届 / Archive current</button>}{canUndo&&<button className="cms-button" type="button" onClick={()=>void undoTurnover()} disabled={ed.busy}><RotateCcw size={16}/>撤销换届 / Undo</button>}</div>}
  {turnoverError&&!turnover&&<p className="cms-error" role="alert">{turnoverError}</p>}
  <header className="dragon-roster-header"><p>APU CLCS · THE PEOPLE</p><h2>{zh}</h2><span>{en}</span>{!archiveId&&<Link viewTransition className="dragon-roster-history-link" to={'/committee/history?region='+encodeURIComponent(region)}>查看历届理事会 <Archive size={16}/></Link>}</header>
  {groups.size?<div className="dragon-roster-groups">{[...groups].map(([label,members])=><section className="dragon-roster-group" key={label}><h3>{label}</h3>{rosterRows(label,members).map((row,rowIndex)=><div className={'dragon-roster-grid'+(rowIndex===0&&row.some(person=>/主席|组长|队长|团长/.test(person.title.trim())&&!person.title.trim().startsWith('副'))?' is-lead-row':'')} key={rowIndex}>{row.map(person=><article className="dragon-roster-person" key={person.id}>
   <div className="dragon-roster-portrait"><img className="dragon-roster-frame" src={dragonFrame} alt=""/><span className="dragon-roster-photo">{person.image?<img src={person.image} alt={person.name||person.nameEn}/>:<span aria-hidden="true">人</span>}</span><span className="dragon-roster-badge">{person.title||'成员'}</span></div>
   <strong>{person.name||person.nameEn}</strong>{person.name&&person.nameEn&&<small>{person.nameEn}</small>}
   {person.titleEn&&<span className="dragon-roster-role-en">{person.titleEn}</span>}
   {whatsappLink(person.phone)&&<a href={whatsappLink(person.phone)} target="_blank" rel="noopener noreferrer" aria-label={'WhatsApp '+(person.name||person.nameEn)}><MessageCircle size={13}/>{formatPhoneDisplay(person.phone)}</a>}
   {ed.editing&&<EditButton label="编辑 / Edit" onClick={()=>open(person.id)}/>}</article>)}</div>)}</section>)}</div>:<p className="dragon-roster-empty">理事名单待公布 / Committee members coming soon</p>}
  {extras.length>0&&<div className="dragon-roster-extra"><BlockList blocks={extras}/></div>}
  {draft&&<ModalEditor title={zh} en={'Edit '+en} close={()=>setDraft(null)}><div className="dragon-roster-editor">
   <div className="dragon-roster-pick"><p>成员 / Members</p>{draft.map((person,index)=><button type="button" key={person.id} className={selected===person.id?'active':''} onClick={()=>setSelected(person.id)}>{index+1}. {person.name||person.nameEn||'新成员 / New member'}</button>)}<button type="button" className="dragon-roster-add" onClick={add}><Plus size={16}/>新增成员 / Add member</button></div>
   {active?<form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}><div className="cms-field-grid"><Field label="中文姓名" en="Chinese name" value={active.name} onChange={v=>update(active.id,'name',v)}/><Field label="英文姓名" en="English name" value={active.nameEn} onChange={v=>update(active.id,'nameEn',v)}/></div>
    <ImageField label="头像照片" en="Portrait photo" cropCircle value={active.image} onChange={v=>update(active.id,'image',v)}/>
    <div className="cms-field-grid">{!teamRoster&&<Field label="组别标题" en="Group heading" value={active.text} onChange={v=>update(active.id,'text',v)} placeholder="决策层 / 组长"/>}</div><RolePresetField scope={teamRoster?'team':'committee'} role={active.title} roleEn={active.titleEn} onChange={(zh,en)=>updateRole(active.id,zh,en)}/>
    {teamRoster&&<p className="dragon-roster-category-hint">小组分类由职位自动确定：组长、副组长、秘书、财政为决策层，其余为理事。</p>}
    <PhoneParts key={active.id} value={active.phone} onChange={v=>update(active.id,'phone',v)}/>
    <div className="cms-inline"><button type="button" className="cms-button" disabled={draft[0]?.id===active.id} onClick={()=>setDraft(moveItem(draft,draft.indexOf(active),-1))}>上移 ↑</button><button type="button" className="cms-button" disabled={draft[draft.length-1]?.id===active.id} onClick={()=>setDraft(moveItem(draft,draft.indexOf(active),1))}>下移 ↓</button><button type="button" className="cms-button danger" onClick={()=>remove(active.id)}><Trash2 size={15}/>移除成员</button></div>
    {error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setDraft(null)}>取消</button><button type="submit" className="cms-button primary" disabled={ed.busy}>保存草稿 / Save draft</button></div></form>:<div className="dragon-roster-no-selection"><Bi zh="选择一位成员，或新增成员" en="Select or add a member"/>{error&&<p className="cms-error" role="alert">{error}</p>}<button type="button" className="cms-button primary" onClick={()=>void save()} disabled={ed.busy}>保存草稿 / Save draft</button></div>}
  </div></ModalEditor>}
  {turnover&&<ModalEditor title="换届" en="Archive this committee" close={()=>setTurnover(false)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void startTurnover()}}><p>现届 {people.length} 位成员的姓名、照片、职位及电话会完整存入历届页面。新一届名单会清空，等待重新填写；此操作先保存为草稿，发布后才对访客生效。</p><Field label="这一届的届别" en="Term to archive" value={term} onChange={setTerm} placeholder="例如 2025/26 第十六届" required/>{turnoverError&&<p className="cms-error" role="alert">{turnoverError}</p>}<div className="cms-form-actions"><button className="cms-button" type="button" onClick={()=>setTurnover(false)}>取消</button><button className="cms-button primary" type="submit" disabled={ed.busy||!term.trim()||!people.length}>存入历届并开始新一届</button></div></form></ModalEditor>}
 </section>
}
