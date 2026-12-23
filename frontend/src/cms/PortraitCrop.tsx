import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import './portrait-crop.css';

const SIZE=280;
const clamp=(value:number,limit:number)=>Math.max(-limit,Math.min(limit,value));

/** The circle is the exact portion exported, with enough extra image to drag in every direction. */
export default function PortraitCrop({file,onSave,onCancel}:{file:File;onSave:(image:string)=>void;onCancel:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),photo=useRef<HTMLImageElement>(null);
 const [dimensions,setDimensions]=useState({width:0,height:0});
 const [zoom,setZoom]=useState(1),[offset,setOffset]=useState({x:0,y:0}),[error,setError]=useState('');
 const drag=useRef<{x:number;y:number;left:number;top:number}|null>(null);
 const pointers=useRef(new Map<number,{x:number;y:number}>());
 const pinch=useRef<{distance:number;zoom:number;x:number;y:number}|null>(null);
 useEffect(()=>{const objectUrl=URL.createObjectURL(file);photo.current?.setAttribute('src',objectUrl);dialog.current?.showModal();return()=>URL.revokeObjectURL(objectUrl)},[file]);
 const scale=dimensions.width&&dimensions.height?SIZE/Math.min(dimensions.width,dimensions.height)*zoom:1;
 const width=dimensions.width*scale,height=dimensions.height*scale;
 const limitX=Math.max(0,(width-SIZE)/2),limitY=Math.max(0,(height-SIZE)/2);
 const x=clamp(offset.x,limitX),y=clamp(offset.y,limitY);
 const onPointerDown=(event:PointerEvent<HTMLDivElement>)=>{
  if(!dimensions.width)return;
  pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(pointers.current.size===2){
   const [a,b]=[...pointers.current.values()];
   pinch.current={distance:Math.hypot(a.x-b.x,a.y-b.y),zoom,x,y};
   drag.current=null;
  }else if(pointers.current.size===1){
  drag.current={x:event.clientX,y:event.clientY,left:x,top:y};
  }
  event.currentTarget.setPointerCapture(event.pointerId);
 };
 const onPointerMove=(event:PointerEvent<HTMLDivElement>)=>{
  if(!pointers.current.has(event.pointerId))return;
  pointers.current.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if(pinch.current&&pointers.current.size>=2){
   const [a,b]=[...pointers.current.values()];
   const next=Math.max(1,Math.min(3,pinch.current.zoom*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(1,pinch.current.distance)));
   setZoom(next);setOffset({x:pinch.current.x*next/pinch.current.zoom,y:pinch.current.y*next/pinch.current.zoom});
   return;
  }
  if(!drag.current)return;
  setOffset({x:clamp(drag.current.left+event.clientX-drag.current.x,limitX),y:clamp(drag.current.top+event.clientY-drag.current.y,limitY)});
 };
 const endPointer=(event:PointerEvent<HTMLDivElement>)=>{
  pointers.current.delete(event.pointerId);pinch.current=null;
  const point=[...pointers.current.values()][0];
  drag.current=point?{x:point.x,y:point.y,left:x,top:y}:null;
 };
 function save(){
  if(!photo.current?.complete||!dimensions.width)return;
  try{
   const canvas=document.createElement('canvas');canvas.width=800;canvas.height=800;
   const ctx=canvas.getContext('2d');if(!ctx)throw Error('无法处理图片');
   const multiplier=800/SIZE;
   ctx.drawImage(photo.current,((SIZE-width)/2+x)*multiplier,((SIZE-height)/2+y)*multiplier,width*multiplier,height*multiplier);
   let data=canvas.toDataURL('image/webp',.85);
   if(data.length>2000000)data=canvas.toDataURL('image/webp',.6);
   if(data.length>2000000)throw Error('图片过大，请选择更小的照片');
   onSave(data);
  }catch(cause){setError(cause instanceof Error?cause.message:'无法处理图片')}
 }
 const style={'--crop-width':width+'px','--crop-height':height+'px','--crop-left':((SIZE-width)/2+x)+'px','--crop-top':((SIZE-height)/2+y)+'px'} as CSSProperties;
 return <dialog ref={dialog} className="cms-portrait-dialog" onCancel={event=>{event.preventDefault();onCancel()}} aria-label="调整圆形头像">
  <header><h3>调整圆形头像 <small>Portrait crop</small></h3><button type="button" onClick={onCancel} aria-label="关闭">×</button></header>
  <p>照片已自动居中并铺满圆形。鼠标或手指拖动位置，滚轮或双指缩放；圆圈里看到的就是保存后的头像。</p>
  <div className="cms-portrait-stage"><div className="cms-portrait-window" style={style} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endPointer} onPointerCancel={endPointer} onWheel={event=>{event.preventDefault();setZoom(current=>Math.max(1,Math.min(3,current-event.deltaY*.002)))}}>
   <img ref={photo} alt="头像裁切预览" draggable={false} onLoad={event=>setDimensions({width:event.currentTarget.naturalWidth,height:event.currentTarget.naturalHeight})} onError={()=>setError('图片无法打开')}/>
  </div></div>
  <label className="cms-portrait-zoom">缩放 / Zoom <input type="range" min="1" max="3" step=".01" value={zoom} onChange={event=>{const next=Number(event.target.value);const ratio=next/zoom;setOffset(current=>({x:current.x*ratio,y:current.y*ratio}));setZoom(next)}}/> {Math.round(zoom*100)}%</label>
  <button className="cms-portrait-reset" type="button" onClick={()=>{setZoom(1);setOffset({x:0,y:0})}}>重置为默认居中 / Reset</button>
  {error&&<p role="alert" className="cms-error">{error}</p>}
  <div className="cms-portrait-actions"><button type="button" onClick={onCancel}>取消</button><button type="button" onClick={save} disabled={!dimensions.width}>使用这张头像</button></div>
 </dialog>;
}
