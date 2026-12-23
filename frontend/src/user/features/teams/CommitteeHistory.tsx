import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Archive} from 'lucide-react';
import {teams} from '../teamdata';
import {useEditor} from '../../../cms/EditorContext';
import {EditButton,Field,ModalEditor} from '../../../cms/EditorUI';
import CommitteeRoster from './CommitteeRoster';
import './committee-history.css';

export default function CommitteeHistory(){
 const ed=useEditor(),[params,setParams]=useSearchParams();
 const all=ed.document.committeeArchives||[];
 const region=params.get('region')||'about:committee';
 const selected=params.get('term')||all.filter(item=>item.region===region).at(-1)?.id;
 const archive=all.find(item=>item.id===selected&&item.region===region);
 const team=teams.find(item=>'team:'+item.slug+':committee'===region);
 const zh=team?team.zh+'理事会':'华文学会理事会';
 const [editingTerm,setEditingTerm]=useState(false),[term,setTerm]=useState(''),[error,setError]=useState('');
 const regions=[...new Set(['about:committee',...all.map(item=>item.region)])];
 async function saveTerm(){if(!archive||!term.trim())return;try{await ed.save({...ed.document,committeeArchives:all.map(item=>item.id===archive.id?{...item,term:term.trim()}:item)});setEditingTerm(false);setError('')}catch(e){setError(String((e as Error).message))}}
 return <main className="clcs-committee-history clcs-page">
  <header className="clcs-committee-history-heading"><Archive size={30}/><div><span>APU CLCS · THE PEOPLE</span><h1>历届理事会</h1><p>Past Committees</p></div></header>
  <nav className="clcs-committee-history-scopes" aria-label="选择学会或小组">{regions.map(key=>{const group=teams.find(item=>'team:'+item.slug+':committee'===key);return <button key={key} type="button" className={key===region?'active':''} aria-current={key===region?'page':undefined} onClick={()=>setParams({region:key})}>{group?.zh||'华文学会'}</button>})}</nav>
  <section aria-label={zh}><h2>{zh}</h2>{all.some(item=>item.region===region)?<><div className="clcs-committee-term-list">{all.filter(item=>item.region===region).map(item=><button key={item.id} type="button" className={item.id===selected?'active':''} aria-pressed={item.id===selected} onClick={()=>setParams({region,term:item.id})}>{item.term}</button>)}</div>{archive&&<><div className="clcs-committee-term-heading"><h3>{archive.term}</h3>{ed.editing&&<EditButton label="编辑届别 / Edit term" onClick={()=>{setTerm(archive.term);setEditingTerm(true);setError('')}}/>}</div><CommitteeRoster key={archive.id} region={region} zh={zh} en="Past Committee" seeds={[]} archiveId={archive.id}/></>}</>:<p className="clcs-committee-history-empty">历届名单尚未公布。</p>}</section>
  {editingTerm&&<ModalEditor title="编辑届别" en="Edit term name" close={()=>setEditingTerm(false)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void saveTerm()}}><Field label="届别" en="Term" value={term} onChange={setTerm} required/>{error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setEditingTerm(false)}>取消</button><button className="cms-button primary" disabled={ed.busy||!term.trim()}>保存草稿</button></div></form></ModalEditor>}
 </main>;
}
