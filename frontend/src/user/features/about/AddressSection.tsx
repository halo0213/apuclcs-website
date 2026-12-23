import {useState} from 'react';
import {MapPin,Mail} from 'lucide-react';
import {MAP_LINKS} from '../../../component/footer/footer';
import {useEditor} from '../../../cms/EditorContext';
import {EditButton,Field,ModalEditor} from '../../../cms/EditorUI';
import {blankBlock} from '../../../cms/types';
import './address-section.css';

const MAP_SRC='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.1478537199923!2d101.7005763!3d3.0550753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4abb795025d9%3A0x1c37182a714ba968!2z5Lqa5aSq56eR5oqA5aSn5a2m!5e0!3m2!1szh-CN!2smy!4v1753102920969!5m2!1szh-CN!2smy';
const DEFAULT_ADDRESS='Asia Pacific University of Technology & Innovation (APU), Technology Park Malaysia, Bukit Jalil, 57000 Kuala Lumpur';
export default function AddressSection(){
 const ed=useEditor(),saved=ed.document.regions['about:address']?.blocks[0];
 const address=saved?.text||DEFAULT_ADDRESS,mapSrc=saved?.link||MAP_SRC;
 const [draft,setDraft]=useState({address,mapSrc}),[open,setOpen]=useState(false),[error,setError]=useState('');
 async function save(){try{await ed.save({...ed.document,regions:{...ed.document.regions,'about:address':{mode:'replace',title:'地址',titleEn:'Address',blocks:[{...blankBlock(),id:'clcs-location',title:'地址',titleEn:'Address',text:draft.address,link:draft.mapSrc}]}}});setOpen(false);setError('')}catch(e){setError(String((e as Error).message))}}
 return <section className="clcs-address-section" aria-labelledby="clcs-address-title">
  <div className="clcs-address-top"><div><p className="clcs-address-kicker">FIND US · APU CLCS</p><h2 id="clcs-address-title">地址 <span>Location</span></h2></div>{ed.editing&&<EditButton label="编辑地址及地图 / Edit location" onClick={()=>{setDraft({address,mapSrc});setError('');setOpen(true)}}/>}</div>
  <div className="clcs-address-details"><p><MapPin size={19}/><span>{address}</span></p><a href="mailto:apuclcs@gmail.com"><Mail size={19}/>apuclcs@gmail.com</a><div className="clcs-address-map-links">{MAP_LINKS.map(link=><a key={link.alt} href={link.href} target="_blank" rel="noreferrer">{link.alt}</a>)}</div></div>
  <div className="clcs-address-map"><iframe title="CLCS Map Location" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div>
  {open&&<ModalEditor title="活动地址" en="Location" close={()=>setOpen(false)}><form className="cms-form" onSubmit={e=>{e.preventDefault();void save()}}><Field label="地址" en="Street address" value={draft.address} onChange={address=>setDraft({...draft,address})} multi required/><Field label="Google 地图嵌入链接" en="Map embed URL" value={draft.mapSrc} onChange={mapSrc=>setDraft({...draft,mapSrc})} required/>{error&&<p className="cms-error" role="alert">{error}</p>}<div className="cms-form-actions"><button type="button" className="cms-button" onClick={()=>setOpen(false)}>取消</button><button className="cms-button primary" disabled={ed.busy}>保存草稿</button></div></form></ModalEditor>}
 </section>;
}
