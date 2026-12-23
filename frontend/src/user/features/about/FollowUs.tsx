import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import InstagramEmbed from './InstagramEmbed';
import FacebookPageEmbed from './FacebookPageEmbed';
import {SOCIAL_LINKS} from '../../../component/footer/footer';
import {useEditor} from '../../../cms/EditorContext';
import {EditButton,Field,ModalEditor} from '../../../cms/EditorUI';
import {blankBlock} from '../../../cms/types';
import './follow-us.css';

interface Props {igFallbackCode:string;fbPage:string;ytChannelId:string;liLink?:string;forumLink?:string}
const latestUploadsPlaylist=(channelId:string)=>`UULF${channelId.slice(2)}`;
const icon=(name:string)=>SOCIAL_LINKS.find(item=>item.alt===name)?.icon||'';
const profile=(name:string)=>SOCIAL_LINKS.find(item=>item.alt===name)?.href||'#';
export default function FollowUs({igFallbackCode,fbPage,ytChannelId,liLink}:Props){
 const ed=useEditor(),settings=ed.document.regions['about:social']?.blocks||[];
 const config=(name:string,fallback:string)=>settings.find(block=>block.id==='social-'+name)?.text||fallback;
 const link=(name:string)=>settings.find(block=>block.id==='social-'+name)?.link||profile(name);
 const ig=config('Instagram',igFallbackCode),fb=config('Facebook',fbPage),yt=config('YouTube',ytChannelId),li=config('LinkedIn',liLink||'');
 const [selected,setSelected]=useState('YouTube');
 const [open,setOpen]=useState(false),[form,setForm]=useState({ig,fb,yt,li}),[error,setError]=useState('');
 async function save(){try{const blocks=[['Instagram',form.ig],['Facebook',form.fb],['YouTube',form.yt],['LinkedIn',form.li]].map(([name,text])=>({...blankBlock('link'),id:'social-'+name,title:name,text,link:link(name)}));await ed.save({...ed.document,regions:{...ed.document.regions,'about:social':{mode:'replace',title:'关注我们',titleEn:'Follow Us',blocks}}});setOpen(false);setError('')}catch(e){setError(String((e as Error).message))}}
 const networks=[['Instagram','精彩瞬间'],['Facebook','活动公告'],['YouTube','演出影片'],['LinkedIn','合作动态']];
 const preview=selected==='Instagram'?<InstagramEmbed fallbackCode={ig}/>:selected==='Facebook'?<FacebookPageEmbed page={fb} className="clcs-social-facebook"/>:selected==='YouTube'?<iframe title="APU CLCS YouTube" src={`https://www.youtube.com/embed/videoseries?list=${latestUploadsPlaylist(yt)}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>:<div className="clcs-social-external"><strong>与华文学会保持联系</strong><p>前往 LinkedIn 查看合作与学会动态。</p><a href={link('LinkedIn')} target="_blank" rel="noopener noreferrer">打开 LinkedIn <ArrowUpRight size={16}/></a></div>;
 return <section className="clcs-social-section"><div className="clcs-social-heading"><div><span>STAY CONNECTED · APU CLCS</span><h2>关注我们</h2><p>我们的最新动态、照片与影片</p></div>{ed.editing&&<EditButton label="编辑社媒内容 / Edit social embeds" onClick={()=>{setForm({ig,fb,yt,li});setError('');setOpen(true)}}/>}</div>
  <div className="clcs-social-layout"><div className="clcs-social-grid" role="tablist" aria-label="选择社交平台">{networks.map(([name,subtitle])=><div className={'clcs-social-choice'+(selected===name?' active':'')} key={name}><button type="button" role="tab" aria-selected={selected===name} onClick={()=>setSelected(name)}><img src={icon(name)} alt=""/><span><strong>{name}</strong><small>{subtitle}</small></span></button><a href={link(name)} target="_blank" rel="noopener noreferrer" aria-label={'前往 '+name}><ArrowUpRight size={17}/></a></div>)}</div><div className="clcs-social-spotlight" role="tabpanel" aria-label={selected+' 动态'}><div className="clcs-social-spotlight-head"><strong>{selected} · 最新动态</strong><a href={link(selected)} target="_blank" rel="noopener noreferrer">前往主页 <ArrowUpRight size={16}/></a></div><div className={'clcs-social-embed clcs-social-'+selected.toLowerCase()} key={selected}>{preview}</div></div></div>

  {open&&<ModalEditor title="关注我们" en="Social embeds" close={()=>setOpen(false)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}><Field label="Instagram 帖文代码" en="Instagram post code" value={form.ig} onChange={ig=>setForm({...form,ig})}/><Field label="Facebook 专页链接" en="Facebook page URL" value={form.fb} onChange={fb=>setForm({...form,fb})}/><Field label="YouTube 频道 ID" en="YouTube channel ID" value={form.yt} onChange={yt=>setForm({...form,yt})}/><Field label="LinkedIn 嵌入链接" en="LinkedIn embed URL" value={form.li} onChange={li=>setForm({...form,li})}/>{error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setOpen(false)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}
 </section>;
}
