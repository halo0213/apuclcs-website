import {useState} from 'react';
import {ArrowUpRight,CalendarDays,Play,Trash2} from 'lucide-react';
import {useEditor} from '../../cms/EditorContext';
import {DateParts} from '../../cms/StructuredFields';
import {Bi,EditButton,Field,ImageField,ModalEditor} from '../../cms/EditorUI';
import {makeId,type Feature,type ContentEvent} from '../../cms/types';
import {useAnnouncements} from './announcements';
import {EventEdit} from '../../cms/EventEditor';
import {EventTile} from './events/eventmainpage';
import {teams} from './teamdata';
import {youtubeVideoId,societyUploadsEmbed} from './youtube';
import './feature-and-team-activities.css';

const fresh=():Feature=>({id:makeId(),title:'',titleEn:'',date:'',description:'',descriptionEn:'',link:'',image:''});
function FeatureEditor({item}:{item?:Feature}){
 const ed=useEditor(),[draft,setDraft]=useState<Feature|null>(null),[error,setError]=useState('');
 if(!ed.editing)return null;
 const items=ed.document.features??[];
 const field=<K extends keyof Feature>(key:K,value:Feature[K])=>setDraft(d=>d?{...d,[key]:value}:d);
 async function save(remove=false){if(!draft)return;try{const features=remove?items.filter(x=>x.id!==draft.id):items.some(x=>x.id===draft.id)?items.map(x=>x.id===draft.id?draft:x):[...items,draft];await ed.save({...ed.document,features});setDraft(null)}catch(e){setError(String((e as Error).message))}}
 return <><EditButton add={!item} label={item?'编辑特色 / Edit':'新增特色 / Add highlight'} onClick={()=>{setError('');setDraft(item?{...item}:fresh())}}/>{draft&&<ModalEditor title={item?'编辑学会特色':'新增学会特色'} en={item?'Edit highlight':'Add highlight'} close={()=>setDraft(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}>
  <div className="cms-field-grid"><Field label="中文名字" en="Chinese title" value={draft.title} required onChange={v=>field('title',v)}/><Field label="英文名字" en="English title" value={draft.titleEn} required onChange={v=>field('titleEn',v)}/></div>
  <DateParts label="日期" en="Date" value={draft.date} onChange={v=>field('date',v)}/>
  <ImageField label="封面照片（选填）" en="Optional cover image" value={draft.image||''} onChange={v=>field('image',v)}/>
  <Field label="视频或网页链接（选填）" en="YouTube or website URL" value={draft.link} onChange={v=>field('link',v)} placeholder="https://www.youtube.com/watch?v=..."/>
  <p className="cms-tip">填写 YouTube 视频链接会自动显示封面，点击封面后可直接播放；上传照片可自行指定封面。</p>
  <div className="cms-field-grid"><Field label="内容简介" en="Chinese description" value={draft.description} multi onChange={v=>field('description',v)}/><Field label="英文简介" en="English description" value={draft.descriptionEn} multi onChange={v=>field('descriptionEn',v)}/></div>
  {error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions">{item&&<button type="button" className="cms-button danger" onClick={()=>{if(window.confirm('删除这个特色？/ Remove this highlight?'))void save(true)}}><Trash2 size={16}/>删除</button>}<button type="button" className="cms-button" onClick={()=>setDraft(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿 / Save draft</button></div>
 </form></ModalEditor>}</>;
}
function FeatureMedia({item}:{item:Feature}){
 const [playing,setPlaying]=useState(false),videoId=youtubeVideoId(item.link);
 const cover=item.image|| (videoId?`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`:'');
 if(playing&&videoId)return <div className="clcs-feature-media"><iframe title={item.title+' 视频'} src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`} loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>;
 if(!cover)return null;
 return <div className="clcs-feature-media">{videoId?<button type="button" onClick={()=>setPlaying(true)} aria-label={'播放 '+item.title+' 视频'}><img src={cover} alt={item.title+' 视频封面'} loading="lazy"/><span className="clcs-feature-play"><Play size={24} fill="currentColor"/></span></button>:<img src={cover} alt={item.title+' 封面'} loading="lazy"/>}</div>;
}
export function FeaturesPage(){const ed=useEditor(),features=ed.document.features??[];return <main className="clcs-page clcs-features"><header className="clcs-page-heading"><div><p className="clcs-eyebrow">APU CLCS</p><h1>学会特色</h1><p>Society Highlights</p></div><FeatureEditor/></header><article className="clcs-feature-video-card"><div className="clcs-feature-media"><iframe src={societyUploadsEmbed()} title="华文学会 YouTube 影片" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div><div className="clcs-feature-content"><h2>学会影像 · APU CLCS</h2><p>这里播放华文学会 YouTube 的最新影片。镜头里有活动、成员和我们一起留下的故事。</p><a href="https://www.youtube.com/@APUCLCS" target="_blank" rel="noopener noreferrer">前往学会 YouTube <ArrowUpRight size={17}/></a></div></article>{features.length?<div className="clcs-feature-list">{features.map(item=><article className="clcs-feature" key={item.id}><FeatureMedia item={item}/><div className="clcs-feature-content"><div className="clcs-feature-date"><CalendarDays size={17}/>{item.date||'日期待公布 / Date TBA'}</div><h2>{item.title}</h2><p className="clcs-feature-en">{item.titleEn}</p>{item.description&&<p>{item.description}</p>}{item.descriptionEn&&<p className="clcs-feature-en">{item.descriptionEn}</p>}<div className="clcs-feature-actions">{item.link&&<a href={item.link} target="_blank" rel="noopener noreferrer">了解更多 / Learn more <ArrowUpRight size={17}/></a>}<FeatureEditor item={item}/></div></div></article>)}</div>:<div className="clcs-feature-empty"><h2><Bi zh="更多学会特色即将公布" en="More highlights coming soon"/></h2></div>}</main>}
export function TeamActivities({slug}:{slug:string}){const {items,events}=useAnnouncements();const team=teams.find(t=>t.slug===slug),filtered=items.filter(x=>x.category==='活动'&&x.team===slug);return <section className="clcs-page clcs-team-activities"><header className="clcs-section-head"><div><h2>小组活动</h2><p>{team?.en||'CLCS'} Team Activities</p></div><EventEdit events={events} team={slug} label="新增小组活动 / Add team event"/></header>{filtered.length?<div className="v15-event-grid">{filtered.map((event:ContentEvent&{to:string})=><EventTile key={event.id} event={event} events={events}/>)}</div>:<p className="clcs-feature-empty">小组活动即将公布 / Team activities coming soon</p>}</section>}
