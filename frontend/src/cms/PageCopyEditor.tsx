import {useEffect,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {Pencil} from 'lucide-react';
import {useEditor} from './EditorContext';
import {blankBlock,type Block} from './types';
import {Bi,Field,ImageField,ModalEditor} from './EditorUI';
import './page-copy-editor.css';

type Choice={region:string;key:string;original:string;value:string;link:string;external:boolean};
type NodeInfo={original:string;key:string;region:string;lastApplied?:string};
type ImageChoice={region:string;key:string;original:string;image:string;alt:string};
const nodeInfo=new WeakMap<Text,NodeInfo>();
type ImageInfo={region:string;key:string;original:string;alt:string;lastApplied?:string;lastAlt?:string};
const imageInfo=new WeakMap<HTMLImageElement,ImageInfo>();
const allowed=(node:Text)=>{
 const parent=node.parentElement;
 return !!parent&&!!node.nodeValue?.trim()&&!parent.closest('script,style,svg,textarea,[contenteditable],.cms-toolbar,.cms-modal,.clcs-copy-control,.clcs-scene-layer');
};
const hash=(value:string)=>{let h=2166136261;for(const char of value){h^=char.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
function identify(node:Text,pathname:string):NodeInfo{
 const previous=nodeInfo.get(node);if(previous&&(previous.region==='copy:shared'||previous.region==='copy:'+(pathname.replace(/^\/+|\/+$/g,'').replace(/[^a-zA-Z0-9_./-]/g,'-')||'home').slice(0,140)))return previous;
 const parent=node.parentElement!;
 const shared=!!parent.closest('.clcs-topbar,.clcs-site-footer');
 const region=shared?'copy:shared':'copy:'+((pathname.replace(/^\/+|\/+$/g,'').replace(/[^a-zA-Z0-9_./-]/g,'-')||'home').slice(0,140));
 const parts:string[]=[];let element:Element|null=parent;
 while(element&&element!==document.body&&parts.length<24){
  const siblings=Array.from(element.parentElement?.children||[]).filter(s=>s.tagName===element!.tagName);
  parts.unshift(element.tagName.toLowerCase()+(siblings.length>1?':'+siblings.indexOf(element):''));
  if(element.classList.contains('clcs-public-body')||element.classList.contains('clcs-topbar'))break;
  element=element.parentElement;
 }
 const original=node.nodeValue||'';
 const index=Array.from(parent.childNodes).indexOf(node);
 const info={original,key:(parts.join('/')+'#'+index+'-'+hash(original)).slice(0,390),region};
 nodeInfo.set(node,info);return info;
}
function directText(element:Element|null){
 while(element&&element!==document.body){
  const node=Array.from(element.childNodes).find((child):child is Text=>child.nodeType===Node.TEXT_NODE&&allowed(child as Text));
  if(node)return node;
  element=element.parentElement;
 }
 return null;
}
function identifyImage(image:HTMLImageElement,pathname:string){
 const prior=imageInfo.get(image);if(prior&&(prior.region==='copy:shared'||prior.region==='copy:'+(pathname.replace(/^\/+|\/+$/g,'').replace(/[^a-zA-Z0-9_./-]/g,'-')||'home').slice(0,140)))return prior;
 const shared=!!image.closest('.clcs-topbar,.clcs-site-footer');
 const region=shared?'copy:shared':'copy:'+((pathname.replace(/^\/+|\/+$/g,'').replace(/[^a-zA-Z0-9_./-]/g,'-')||'home').slice(0,140));
 const parts:string[]=[];let element:Element|null=image;
 while(element&&element!==document.body&&parts.length<24){const siblings=Array.from(element.parentElement?.children||[]).filter(s=>s.tagName===element!.tagName);parts.unshift(element.tagName.toLowerCase()+(siblings.length>1?':'+siblings.indexOf(element):''));if(element.classList.contains('clcs-public-body')||element.classList.contains('clcs-topbar'))break;element=element.parentElement}
 const original=image.getAttribute('src')||'';
 const info:ImageInfo={region,key:(parts.join('/')+'#image-'+hash(original)).slice(0,390),original,alt:image.alt};imageInfo.set(image,info);return info;
}
function collect(root:Element,pathname:string,overrides:Record<string,Map<string,Block>>){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode as Text;if(!allowed(node))continue;
  let info=identify(node,pathname),block=overrides[info.region]?.get(info.key);
  if(info.lastApplied!==undefined&&node.nodeValue!==info.lastApplied&&node.nodeValue!==info.original){nodeInfo.delete(node);info=identify(node,pathname);block=overrides[info.region]?.get(info.key)}
  if(block){if(node.nodeValue!==block.text)node.nodeValue=block.text;info.lastApplied=block.text}
  else if(info.lastApplied!==undefined&&node.nodeValue===info.lastApplied){node.nodeValue=info.original;info.lastApplied=undefined}
  else if(node.nodeValue!==info.original){nodeInfo.delete(node);identify(node,pathname)}
  const anchor=node.parentElement?.closest('a[href]');
  const link=block?.link;
  if(anchor&&link&&/^(https?:\/\/|mailto:)/i.test(link)&&anchor.getAttribute('href')!==link)anchor.setAttribute('href',link);
 }
 for(const image of Array.from(root.querySelectorAll<HTMLImageElement>('img[src]'))){
  if(image.closest('.cms-toolbar,.cms-modal,.clcs-copy-control'))continue;
  let info=identifyImage(image,pathname),block=overrides[info.region]?.get(info.key);
  const current=image.getAttribute('src')||'';
  if(info.lastApplied!==undefined&&current!==info.lastApplied&&current!==info.original){imageInfo.delete(image);info=identifyImage(image,pathname);block=overrides[info.region]?.get(info.key)}
  if(block?.image){if(current!==block.image)image.setAttribute('src',block.image);info.lastApplied=block.image}
  else if(info.lastApplied!==undefined&&current===info.lastApplied){image.setAttribute('src',info.original);info.lastApplied=undefined}
  else if(current!==info.original){imageInfo.delete(image);identifyImage(image,pathname)}
  if(block?.text){if(image.alt!==block.text)image.alt=block.text;info.lastAlt=block.text}
  else if(info.lastAlt!==undefined&&image.alt===info.lastAlt){image.alt=info.alt;info.lastAlt=undefined}
 }
}

/** Admin mode can edit any visible page copy in place, including external CTA URLs. */
export default function PageCopyEditor(){
 const ed=useEditor(),{pathname}=useLocation();
 const [active,setActive]=useState(false),[choice,setChoice]=useState<Choice|null>(null),[imageChoice,setImageChoice]=useState<ImageChoice|null>(null),[artScene,setArtScene]=useState(''),[artDraft,setArtDraft]=useState(''),[error,setError]=useState('');
 useEffect(()=>{
  const overrides:Record<string,Map<string,Block>>={};
  for(const [name,region] of Object.entries(ed.document.regions))if(name.startsWith('copy:'))overrides[name]=new Map(region.blocks.map(block=>[block.title,block]));
  let frame=0;
  const update=()=>{frame=0;const body=document.querySelector('.clcs-public-body');if(body)collect(body,pathname,overrides);const nav=document.querySelector('.clcs-topbar');if(nav)collect(nav,pathname,overrides)};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const observer=new MutationObserver(schedule);
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  update();
  return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[ed.document,pathname]);
 useEffect(()=>{
  if(!ed.editing||!active||pathname.startsWith('/admin'))return;
  function capture(event:MouseEvent){
   const target=event.target;if(!(target instanceof Element)||target.closest('.cms-toolbar,.cms-modal,.clcs-copy-control'))return;
   if(target instanceof HTMLImageElement){const info=identifyImage(target,pathname),saved=ed.document.regions[info.region]?.blocks.find(block=>block.title===info.key);event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();setError('');setImageChoice({region:info.region,key:info.key,original:info.original,image:saved?.image||info.original,alt:saved?.text||info.alt});return}
   const node=directText(target);if(!node)return;
   const info=identify(node,pathname),anchor=node.parentElement?.closest('a[href]');
   const external=!!anchor&&/^(https?:\/\/|mailto:)/i.test(anchor.getAttribute('href')||'');
   const saved=ed.document.regions[info.region]?.blocks.find(block=>block.title===info.key);
   event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
   setError('');setChoice({region:info.region,key:info.key,original:info.original,value:saved?.text??info.original,link:saved?.link||anchor?.getAttribute('href')||'',external});
  }
  document.addEventListener('click',capture,true);
  return()=>document.removeEventListener('click',capture,true);
 },[ed.editing,active,pathname,ed.document]);
 async function save(){if(!choice)return;setError('');try{
  if(!choice.value.trim())throw Error('显示文字不能留空。');
  const previous=ed.document.regions[choice.region]||{mode:'append' as const,title:'页面文字与链接',titleEn:'Page copy and links',blocks:[]};
  const existing=previous.blocks.find(block=>block.title===choice.key);
  if(!existing&&previous.blocks.length>=80)throw Error('此页面的文字修改已达 80 项，请联络网站维护者。');
  const block:Block={...(existing||blankBlock(choice.external?'link':'text')),kind:choice.external?'link':'text',title:choice.key,text:choice.value,link:choice.external?choice.link:''};
  const blocks=existing?previous.blocks.map(item=>item.id===existing.id?block:item):[...previous.blocks,block];
  await ed.save({...ed.document,regions:{...ed.document.regions,[choice.region]:{...previous,blocks}}});setChoice(null);
 }catch(e){setError(e instanceof Error?e.message:'保存失败')}}
 async function saveImage(){if(!imageChoice)return;setError('');try{
  const previous=ed.document.regions[imageChoice.region]||{mode:'append' as const,title:'页面文字与图片',titleEn:'Page copy and images',blocks:[]};
  const existing=previous.blocks.find(block=>block.title===imageChoice.key);
  if(!existing&&previous.blocks.length>=80)throw Error('此页面的修改已达 80 项，请联络网站维护者。');
  const block:Block={...(existing||blankBlock('image')),kind:'image',title:imageChoice.key,text:imageChoice.alt,image:imageChoice.image};
  await ed.save({...ed.document,regions:{...ed.document.regions,[imageChoice.region]:{...previous,blocks:existing?previous.blocks.map(item=>item.id===existing.id?block:item):[...previous.blocks,block]}}});setImageChoice(null)
 }catch(e){setError(e instanceof Error?e.message:'保存失败')}}
 function openArtwork(){const scene=Array.from(document.querySelector('.clcs-scene-layer')?.classList||[]).find(name=>name.startsWith('clcs-scene--'))?.replace('clcs-scene--','')||'home';setArtScene(scene);setArtDraft(ed.document.regions['scene:'+scene]?.blocks[0]?.image||'');setError('')}
 async function saveArtwork(){if(!artScene)return;setError('');try{
  const regions={...ed.document.regions};
  if(artDraft.trim()){const existing=regions['scene:'+artScene]?.blocks[0];regions['scene:'+artScene]={mode:'replace',title:'大背景画面',titleEn:'Page scenery',blocks:[{...(existing||blankBlock('image')),kind:'image',title:artScene,image:artDraft}]}}
  else delete regions['scene:'+artScene];
  await ed.save({...ed.document,regions});setArtScene('');
 }catch(e){setError(e instanceof Error?e.message:'保存失败')}}
 if(!ed.editing||pathname.startsWith('/admin'))return null;
 return <div className="clcs-copy-control">
  <button type="button" className={active?'is-active':''} aria-pressed={active} onClick={()=>setActive(v=>!v)}><Pencil size={17}/>{active?'结束逐字编辑':'编辑页面文字与链接'}</button>
  <button type="button" onClick={openArtwork}>更换本页大背景</button>
  {active&&<p>点击页面上的文字；点击外部按钮可同时修改网址。</p>}
  {choice&&<ModalEditor title="编辑页面文字" en="Edit page copy" close={()=>setChoice(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}>
   <p className="cms-tip">原文：{choice.original}</p><Field label="显示文字" en="Visible text" value={choice.value} onChange={v=>setChoice({...choice,value:v})} multi/>
   {choice.external&&<Field label="按钮链接" en="External URL or email" value={choice.link} onChange={v=>setChoice({...choice,link:v})}/>}
   {error&&<p role="alert" className="cms-error">{error}</p>}
   <div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setChoice(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div>
  </form></ModalEditor>}
  {imageChoice&&<ModalEditor title="编辑页面图片" en="Edit page image" close={()=>setImageChoice(null)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void saveImage()}}><p className="cms-tip">原图：{imageChoice.original.slice(0,160)}</p><ImageField label="替换图片" en="Replacement image" value={imageChoice.image} onChange={value=>setImageChoice({...imageChoice,image:value})}/><Field label="图片说明" en="Alternative text" value={imageChoice.alt} onChange={value=>setImageChoice({...imageChoice,alt:value})}/>{error&&<p role="alert" className="cms-error">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setImageChoice(null)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}
  {artScene&&<ModalEditor title="更换页面大背景" en="Page background" close={()=>setArtScene('')}><form className="cms-form" onSubmit={e=>{e.preventDefault();void saveArtwork()}}><p className="cms-tip">上传图片会替换当前主题背景；清空图片后保存，即恢复预设画面。五档颜色模式仍会自动套用。</p><ImageField label="背景图片" en="Background artwork" value={artDraft} onChange={setArtDraft}/><Field label="或填写图片网址" en="Image URL (optional)" value={artDraft.startsWith('data:')?'':artDraft} onChange={setArtDraft} placeholder="https://..."/>{error&&<p role="alert" className="cms-error">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setArtDraft('')}>恢复预设</button><button type="button" className="cms-button" onClick={()=>setArtScene('')}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}
  <span className="sr-only"><Bi zh="管理员页面文字编辑" en="Admin page copy editor"/></span>
 </div>;
}
