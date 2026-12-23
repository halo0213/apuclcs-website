import {useState} from 'react';
import {ArrowUpRight,Mail} from 'lucide-react';
import {useEditor} from '../../../cms/EditorContext';
import {Bi,EditButton,Field,ModalEditor} from '../../../cms/EditorUI';
import {blankBlock,type Block} from '../../../cms/types';
import './registration-section.css';

const region='about:membership-invitation';
const defaultInvitation:Block={...blankBlock('link'),id:'membership-invitation',title:'加入我们',titleEn:'Member Registration',name:'报名成为会员',text:'学会的精彩活动与重要事务，我们都会在会员群组通知。想第一时间知道最新消息、参与更多活动？报名成为华文学会会员，和我们一起探索更多精彩。',textEn:'',link:'https://docs.google.com/forms/d/e/1FAIpQLSf7UzY3cq5waxZWk1MvO2ojnjrNI5MgjbpwwBxlhScT-IdZrw/viewform'};

export default function RegistrationSection(){
 const ed=useEditor(),saved=ed.document.regions[region]?.blocks[0];
 const invitation=saved||defaultInvitation;
 const [draft,setDraft]=useState<Block|null>(null),[error,setError]=useState('');
 const change=(key:keyof Block,value:string)=>setDraft(current=>current?{...current,[key]:value}:current);
 async function save(){if(!draft)return;setError('');try{
  await ed.save({...ed.document,regions:{...ed.document.regions,[region]:{mode:'replace',title:'会员报名邀请',titleEn:'Member registration invitation',blocks:[draft]}}});setDraft(null);
 }catch(e){setError(e instanceof Error?e.message:'保存失败')}}
 return <section className="clcs-registration-card" aria-labelledby="clcs-registration-title">
  <div className="clcs-registration-copy"><span>JOIN THE COMMUNITY · APU CLCS</span><h2 id="clcs-registration-title">{invitation.title} <small>{invitation.titleEn}</small></h2><p>{invitation.text}</p>{invitation.textEn&&<p className="clcs-registration-english">{invitation.textEn}</p>}</div>
  <div className="clcs-registration-actions">{invitation.link?<a href={invitation.link} target="_blank" rel="noopener noreferrer">{invitation.name||'报名成为会员'} <ArrowUpRight size={17}/></a>:<span>报名链接待公布</span>}<a href="mailto:apuclcs@gmail.com"><Mail size={17}/>联络学会</a>{ed.editing&&<EditButton label="编辑会员报名文案与链接 / Edit registration" onClick={()=>{setDraft({...invitation});setError('')}}/>}</div>
  {draft&&<ModalEditor title="编辑会员报名" en="Edit member registration" close={()=>setDraft(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}><div className="cms-field-grid"><Field label="标题" en="Heading" value={draft.title} onChange={v=>change('title',v)} required/><Field label="英文标题" en="English heading" value={draft.titleEn} onChange={v=>change('titleEn',v)}/></div><Field label="按钮文字" en="Button label" value={draft.name} onChange={v=>change('name',v)} required/><Field label="中文邀请文案" en="Chinese caption" value={draft.text} onChange={v=>change('text',v)} multi required/><Field label="英文邀请文案（选填）" en="English caption (optional)" value={draft.textEn} onChange={v=>change('textEn',v)} multi/><Field label="会员报名表链接" en="Membership form URL" value={draft.link} onChange={v=>change('link',v)} type="url" required/><p className="cms-tip"><Bi zh="保存草稿后，记得在管理员工具栏点击发布。" en="Publish the draft after saving."/></p>{error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setDraft(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}
 </section>;
}
