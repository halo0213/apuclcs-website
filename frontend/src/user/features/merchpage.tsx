import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight, Search, Package, X, Image as ImageIcon} from 'lucide-react';
import {useEditor} from '../../cms/EditorContext';
import {Bi, EditButton, Field, ImageField, ModalEditor} from '../../cms/EditorUI';
import {blankProduct, type Product} from '../../cms/types';
import {productImage} from './product-image';
import './merchpage.css';

const statuses={available:['开放订购','Available'],coming:['敬请期待','Coming soon'],soldout:['已售罄','Sold out']} as const;
const money=(p:Product)=>p.price!==''?'RM '+Number(p.price).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2}):'';
function ProductImage({product}:{product:Product}){const [source,setSource]=useState(product.image);useEffect(()=>{let live=true;setSource(product.image);if(product.image)void productImage(product.image).then(next=>{if(live)setSource(next)});return()=>{live=false}},[product.image]);return product.image?<img src={source} alt={product.title+' '+product.titleEn}/>:<span className="merch-no-image"><ImageIcon size={28}/><Bi zh="暂无图片" en="Image pending"/></span>}
function ProductDetail({product,close}:{product:Product;close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{ref.current?.showModal()},[]);
 return <dialog ref={ref} className="merch-product-dialog" aria-label={`${product.title} · 商品详情`} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
   <div className="merch-product-actions"><button type="button" onClick={close} aria-label="关闭商品详情"><X size={21}/></button></div>
  <div className="merch-product-dialog-inner">
   <div className="merch-detail"><div className="merch-detail-image"><ProductImage product={product}/></div><div className="merch-detail-copy"><span className="merch-detail-eyebrow">APU CLCS · COLLECTION</span><span className={'merch-status '+product.status}><Bi zh={statuses[product.status][0]} en={statuses[product.status][1]}/></span><h2>{product.title}</h2><p className="merch-heading-en">{product.titleEn}</p><strong className="merch-detail-price">{money(product)||'价格待定 / TBA'}</strong><div className="merch-description"><p>{product.description}</p><p>{product.descriptionEn}</p></div><div className="merch-detail-cta">{product.status==='available'&&product.orderUrl?<a className="merch-action" href={product.orderUrl} target="_blank" rel="noreferrer">立即订购 / Order <ArrowUpRight size={18}/></a>:<span className="merch-order-note">{product.status==='soldout'?'商品已售罄 / Sold out':'订购链接尚未开放 / Orders not open'}</span>}</div></div></div>
  </div>
 </dialog>;
}
function ProductForm({product,close}:{product:Product;close:()=>void}){
 const ed=useEditor(),[draft,setDraft]=useState({...product}),[error,setError]=useState(''),[remove,setRemove]=useState(false);
 const set=<K extends keyof Product>(k:K,v:Product[K])=>setDraft(p=>({...p,[k]:v}));
 const current=ed.document.products??[];
 const existing=current.some(p=>p.id===product.id);
 async function commit(deleting=false){setError('');try{await ed.save({...ed.document,products:deleting?current.filter(p=>p.id!==product.id):existing?current.map(p=>p.id===product.id?draft:p):[...current,draft]});close()}catch(e){setError((e as Error).message)}}
 return <ModalEditor title={existing?'编辑商品':'新增商品'} en={existing?'Edit product':'Add product'} close={close}>
 <form className="cms-form" onSubmit={e=>{e.preventDefault();void commit()}}>
 <div className="cms-field-grid"><Field label="中文名称" en="Chinese name" required value={draft.title} onChange={v=>set('title',v)}/><Field label="英文名称" en="English name" required value={draft.titleEn} onChange={v=>set('titleEn',v)}/></div>
 <div className="cms-field-grid"><Field label="中文分类" en="Chinese category" value={draft.category} onChange={v=>set('category',v)}/><Field label="英文分类" en="English category" value={draft.categoryEn} onChange={v=>set('categoryEn',v)}/></div>
 <ImageField label="商品照片" en="Product photo" value={draft.image} onChange={v=>set('image',v)}/>
 <div className="cms-field-grid"><Field label="价格（RM，选填）" en="Price (optional)" value={draft.price} onChange={v=>set('price',v)} placeholder="25.00"/><label className="cms-field"><Bi zh="状态" en="Availability"/><select value={draft.status} onChange={e=>set('status',e.target.value as Product['status'])}>{Object.entries(statuses).map(([key,s])=><option key={key} value={key}>{s.join(' / ')}</option>)}</select></label></div>
 <div className="cms-field-grid"><Field label="中文简介" en="Chinese description" value={draft.description} onChange={v=>set('description',v)} multi/><Field label="英文简介" en="English description" value={draft.descriptionEn} onChange={v=>set('descriptionEn',v)} multi/></div>
 <Field label="订购表单链接（选填）" en="Order form URL (optional)" value={draft.orderUrl} onChange={v=>set('orderUrl',v)} placeholder="https://..."/>
 {error&&<p className="cms-error" role="alert">{error}</p>}
 {remove&&<p className="cms-error">确定从草稿删除商品？ / Remove this product from the draft?</p>}
 <div className="cms-form-actions">{existing&&<button type="button" className="cms-button" disabled={ed.busy} onClick={()=>remove?void commit(true):setRemove(true)}>{remove?'确认删除 / Confirm removal':'删除 / Remove'}</button>}<button type="button" className="cms-button" onClick={close}>取消 / Cancel</button><button className="cms-button primary" disabled={ed.busy}>保存草稿 / Save draft</button></div>
 </form></ModalEditor>
}
export default function MerchPage(){
 const ed=useEditor(),[query,setQuery]=useState(''),[category,setCategory]=useState(''),[sort,setSort]=useState('default'),[selected,setSelected]=useState<string|null>(null),[editing,setEditing]=useState<Product|null>(null);
 const products=ed.document.products??[],categories=[...new Map(products.filter(p=>p.category).map(p=>[p.category,p.categoryEn])).entries()];
 const q=query.trim().toLocaleLowerCase(),visible=products.filter(p=>(!category||p.category===category)&&[p.title,p.titleEn,p.category,p.categoryEn,p.description,p.descriptionEn].join(' ').toLocaleLowerCase().includes(q)).sort((a,b)=>sort==='low'||sort==='high'?(a.price===''&&b.price===''?0:a.price===''?1:b.price===''?-1:(Number(a.price)-Number(b.price))*(sort==='low'?1:-1)):0);
 const detail=products.find(p=>p.id===selected);
 return <main className="clcs-page merch-page">
 <header className="merch-heading"><div><p className="merch-overline">APU CLCS</p><h1>周边商品</h1><p className="merch-heading-en">Merchandise</p><p className="merch-intro">把学会的记忆，带进日常。<br/><span>Take a little piece of CLCS into everyday life.</span></p></div><EditButton add label="新增商品 / Add product" onClick={()=>setEditing(blankProduct())}/></header>
 <div className="merch-tools"><label className="merch-search"><Search size={20}/><input aria-label="搜索商品 / Search products" placeholder="搜索商品 / Search" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" aria-label="清除搜索 / Clear search" onClick={()=>setQuery('')}><X size={18}/></button>}</label><select aria-label="商品排序 / Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">默认排序 / Default</option><option value="low">价格由低到高 / Price ↑</option><option value="high">价格由高到低 / Price ↓</option></select></div>
 {categories.length>1&&<nav className="merch-categories" aria-label="商品类别 / Product categories">{categories.map(([zh,en])=><button key={zh} type="button" className={category===zh?'active':''} aria-pressed={category===zh} onClick={()=>setCategory(category===zh?'':zh)}><Bi zh={zh} en={en}/></button>)}</nav>}
 <div className="merch-results">{visible.length} 件商品 <span>/ {visible.length} products</span></div>
 {visible.length?<div className="merch-grid">{visible.map(product=><article className="merch-card" key={product.id}><button className="merch-card-link" onClick={()=>setSelected(product.id)} type="button"><div className="merch-card-photo"><ProductImage product={product}/><span className={'merch-status '+product.status}>{statuses[product.status][0]}</span></div><div className="merch-card-info"><div className="merch-card-name"><h2>{product.title}</h2><p>{product.titleEn}</p></div><div className="merch-card-bottom"><strong>{money(product)||'价格待定 / TBA'}</strong><span className="merch-open-icon"><ArrowUpRight size={18}/></span></div></div></button><EditButton label="编辑商品 / Edit" onClick={()=>setEditing(product)}/></article>)}</div>:<section className="merch-empty"><Package size={38} strokeWidth={1.2}/><h2>{products.length?'未找到商品':'商品即将公布'}</h2><p>{products.length?'No matching products':'Our collection is coming soon'}</p>{products.length>0&&<button onClick={()=>{setCategory('');setQuery('')}} className="merch-action">查看全部 / Show all</button>}</section>}
 {detail&&<ProductDetail product={detail} close={()=>setSelected(null)}/>}
 {editing&&ed.editing&&<ProductForm product={editing} close={()=>setEditing(null)}/>}
 </main>
}
