// Remove a flat studio backdrop (including white) without changing the stored original.
// Only edge-connected pixels are removed, leaving white details inside the product intact.
const cache=new Map<string,Promise<string>>();
export function productImage(source:string):Promise<string>{
 const found=cache.get(source);if(found)return found;
 const result=new Promise<string>(resolve=>{
  const image=new Image();
  image.crossOrigin='anonymous';
  image.onerror=()=>resolve(source);
  image.onload=()=>{try{
   const size=1100/Math.max(image.naturalWidth,image.naturalHeight);
   const width=Math.max(1,Math.round(image.naturalWidth*Math.min(size,1)));
   const height=Math.max(1,Math.round(image.naturalHeight*Math.min(size,1)));
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   const context=canvas.getContext('2d',{willReadFrequently:true});if(!context){resolve(source);return}
   context.drawImage(image,0,0,width,height);
   const pixels=context.getImageData(0,0,width,height),data=pixels.data;
   // The dominant edge colour must be a uniform light or blue studio backdrop.
   const samples:number[][]=[];
   const step=Math.max(1,Math.floor(Math.min(width,height)/60));
   for(let x=0;x<width;x+=step)for(const y of [0,height-1])samples.push([data[(y*width+x)*4],data[(y*width+x)*4+1],data[(y*width+x)*4+2]]);
   for(let y=0;y<height;y+=step)for(const x of [0,width-1])samples.push([data[(y*width+x)*4],data[(y*width+x)*4+1],data[(y*width+x)*4+2]]);
   const candidates=samples.filter(([r,g,b])=>Math.min(r,g,b)>227||(b>r*1.2&&b>g*1.08&&b-r>22&&b>55));
   if(candidates.length<samples.length*.58){resolve(source);return}
   const median=(index:number)=>candidates.map(c=>c[index]).sort((a,b)=>a-b)[Math.floor(candidates.length/2)];
   const red=median(0),green=median(1),bl=median(2);
   const difference=(index:number)=>Math.hypot(data[index]-red,data[index+1]-green,data[index+2]-bl);
   if(candidates.filter(([r,g,b])=>Math.hypot(r-red,g-green,b-bl)<34).length<samples.length*.52){resolve(source);return}
   const visited=new Uint8Array(width*height),queue=new Int32Array(width*height);
   let head=0,tail=0;
   const add=(p:number)=>{if(visited[p]||difference(p*4)>39)return;visited[p]=1;queue[tail++]=p};
   for(let x=0;x<width;x++){add(x);add((height-1)*width+x)}
   for(let y=0;y<height;y++){add(y*width);add(y*width+width-1)}
   if(tail<(width+height)*.2){resolve(source);return}
   while(head<tail){const p=queue[head++],x=p%width,y=Math.floor(p/width);data[p*4+3]=0;
    if(x>0)add(p-1);if(x<width-1)add(p+1);if(y>0)add(p-width);if(y<height-1)add(p+width)}
   // Soften the one-pixel colour fringe while retaining the product's printed blues.
   for(let p=0;p<visited.length;p++)if(!visited[p]&&difference(p*4)<48){const x=p%width,y=Math.floor(p/width);if((x>0&&visited[p-1])||(x<width-1&&visited[p+1])||(y>0&&visited[p-width])||(y<height-1&&visited[p+width]))data[p*4+3]=Math.round(data[p*4+3]*.55)}
   context.putImageData(pixels,0,0);resolve(canvas.toDataURL('image/webp',.9));
  }catch{resolve(source)}};
  image.src=source;
 });
 cache.set(source,result);if(cache.size>24)cache.delete(cache.keys().next().value!);return result;
}
