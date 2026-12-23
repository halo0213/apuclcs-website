/**
 * Production startup for the complete V21 release.
 * Uses our precompiled frontend, existing source media and Node only.
 * No Vite, Rollup, esbuild or native compiler is loaded.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const bundle=path.join(root,'prebuilt');
const dist=path.join(root,'dist');
const exists=async p=>fs.stat(p).then(()=>true,e=>{if(e.code==='ENOENT')return false;throw e});
const hash=b=>createHash('sha256').update(b).digest('hex');
function safe(base,relative){
 if(typeof relative!=='string'||!relative||relative.includes('\\'))throw Error('Invalid package path');
 const out=path.resolve(base,relative);if(!out.startsWith(base+path.sep))throw Error('Invalid package path: '+relative);return out;
}
async function prepare(){
 const manifestBytes=await fs.readFile(path.join(bundle,'manifest.json'));
 const manifest=JSON.parse(manifestBytes.toString('utf8'));
 const release=hash(manifestBytes);
 const index=path.join(dist,'index.html');
 if(await exists(index)){
   if(process.argv.includes('--use-dist'))return;
   const stamp=await fs.readFile(path.join(dist,'.clcs-release'),'utf8').catch(()=> '');
   if(stamp===release)return;
 }
 const stage=path.join(root,'.dist-prebuilt-'+process.pid+'-'+Date.now());
 try{
  await fs.mkdir(stage,{recursive:true});
  for(const f of manifest.files){
   const source=safe(f.local?root:bundle,f.from);
   const dest=safe(stage,f.to);
   let bytes;try{bytes=await fs.readFile(source)}catch{throw Error('Missing packaged file: '+f.from)}
   if(!(f.local&&f.from.startsWith('public/'))&&hash(bytes)!==f.sha256)throw Error('Packaged asset differs: '+f.from+'. Please extract the complete ZIP again.');
   await fs.mkdir(path.dirname(dest),{recursive:true});
   await fs.writeFile(dest,bytes);
  }
  await fs.writeFile(path.join(stage,'.clcs-release'),release);
  // Windows can refuse a directory rename while Explorer, an editor, or an
  // antivirus scanner has a handle inside dist. Copy assets in place there,
  // publishing index.html only after every referenced asset is ready.
  if(process.platform==='win32'||process.env.CLCS_INPLACE_DIST==='1'){
   await fs.mkdir(dist,{recursive:true});
   const copy=async relative=>{
    const source=safe(stage,relative),dest=safe(dist,relative);
    if(await exists(dest)){
     const [oldBytes,newBytes]=await Promise.all([fs.readFile(dest),fs.readFile(source)]);
     if(hash(oldBytes)===hash(newBytes))return;
    }
    await fs.mkdir(path.dirname(dest),{recursive:true});
    await fs.copyFile(source,dest);
   };
   for(const f of manifest.files)if(f.to!=='index.html')await copy(f.to);
   await copy('index.html');
   await fs.writeFile(path.join(dist,'.clcs-release'),release);
   await fs.rm(stage,{recursive:true,force:true});
   console.log('Precompiled V21 frontend ready.');
   return;
  }
  let backup;
  if(await exists(dist)){backup=dist+'-backup-'+Date.now();await fs.rename(dist,backup)}
  try{await fs.rename(stage,dist)}catch(e){if(backup)await fs.rename(backup,dist);throw e}
  if(backup)await fs.rm(backup,{recursive:true,force:true}).catch(()=>{});
  console.log('Precompiled V21 frontend ready.');
 }catch(e){await fs.rm(stage,{recursive:true,force:true}).catch(()=>{});throw e}
}
try{
 await prepare();
 console.log('Open http://'+(process.env.API_HOST||(process.env.RENDER?'0.0.0.0':'127.0.0.1'))+':'+Number(process.env.API_PORT||process.env.PORT||8787));
 await import('../server/index.mjs');
}catch(e){
 console.error('APUCLCS startup failed:',e.message);
 process.exitCode=1;
}
