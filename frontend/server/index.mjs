import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createAdminAuth} from './auth.mjs';
import {config,loadBook,root,privateDir} from './source.mjs';
import {createContentStore} from './content.mjs';
import {answerQuestion} from './assistant.mjs';
import {assemble,publicRanking,searchMembers,publicProfile,privateProfile,SHEETS} from './database.mjs';
let cache=null,loadPromise=null;
const content=createContentStore(privateDir);
const adminAuth=createAdminAuth();
const release='21.0.0';
async function fontStatus(){
 let file;try{file=await fs.open(path.join(root,'public/fonts/KEHUA-BANGSHU.woff2'),'r');const header=Buffer.alloc(4);const {bytesRead}=await file.read(header,0,4,0);return bytesRead===4&&header.toString('ascii')==='wOF2';}catch{return false}finally{await file?.close();}
}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf','.mp4':'video/mp4','.ico':'image/x-icon'};
function json(res,status,body){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))}
async function getData(cfg,force=false){
 if(cache&&cache.source===cfg.source&&!force&&Date.now()-cache.time<Math.max(5,cfg.refreshSeconds)*1000)return cache;
 if(loadPromise)return loadPromise;
 loadPromise=(async()=>{const book=await loadBook(cfg);const db=assemble(book,cfg);return cache={db,book,source:cfg.source,time:Date.now()}})();
 try{return await loadPromise}finally{loadPromise=null}
}
let failures=new Map();
function rateLimited(ip){const now=Date.now();const prev=failures.get(ip);if(!prev||prev.until<now){failures.set(ip,{n:1,until:now+60000});return false;}return ++prev.n>12;}
const assistantFailures=new Map();
function assistantRateLimited(ip){const now=Date.now(),v=assistantFailures.get(ip);if(!v||v.until<now){assistantFailures.set(ip,{n:1,until:now+60000});return false}return ++v.n>12}
async function body(req,limit=8192){const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>limit)throw Object.assign(Error('请求太长 / Request too large'),{status:413});chunks.push(chunk)}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{throw Object.assign(Error('JSON 格式不正确'),{status:400})}}
const server=http.createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost');
  if(u.pathname==='/api/site/status'&&req.method==='GET')return json(res,200,{version:release,bangshu:await fontStatus()});
  const cfg=await config();
  if(u.pathname.startsWith('/api/')){
   if(req.method==='POST'&&u.pathname==='/api/assistant'){
    if(assistantRateLimited(req.socket.remoteAddress))return json(res,429,{error:'捏捏需要休息一下，请稍后再问～'});
    const b=await body(req,12000);
    if(typeof b?.message!=='string'||!b.message.trim()||b.message.length>1000||!Array.isArray(b.history)||b.history.length>8||b.history.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>1000))return json(res,400,{error:'消息格式不正确。'});
    const published=(await content.public()).document;
    return json(res,200,await answerQuestion(b.message.trim(),b.history,published));
   }
   if(req.method==='POST'&&u.pathname==='/api/feedback'){
    if(rateLimited(req.socket.remoteAddress))return json(res,429,{error:'请稍后再提交。'});
    const b=await body(req);if(!Number.isInteger(b.rating)||b.rating<1||b.rating>5||typeof b.comment!=='string'||b.comment.trim().length>1500)return json(res,400,{error:'反馈格式不正确。'});
    await fs.mkdir(privateDir,{recursive:true});await fs.appendFile(path.join(privateDir,'feedback.jsonl'),JSON.stringify({at:new Date().toISOString(),rating:b.rating,comment:b.comment.trim()})+'\n');
    return json(res,200,{ok:true});
   }
   if(u.pathname==='/api/admin/login'&&req.method==='POST'){
    const b=await body(req);if(!b||typeof b!=='object')return json(res,400,{error:'Invalid login request'});
    const token=adminAuth.login(b.password,cfg,req.socket.remoteAddress);return json(res,200,{token,state:await content.read()});
   }
   if(u.pathname.startsWith('/api/admin/')){
    if(!adminAuth.allowed(req,cfg))return json(res,401,{error:'登录已失效，请重新登入。 / Session expired. Sign in again.'});
    if(u.pathname==='/api/admin/logout'&&req.method==='POST'){adminAuth.logout(req);return json(res,200,{ok:true});}
   }
   if(u.pathname==='/api/content'&&req.method==='GET')return json(res,200,await content.public());
   if(u.pathname==='/api/admin/content'&&req.method==='GET')return json(res,200,await content.read());
   if(u.pathname==='/api/admin/content/draft'&&req.method==='PUT'){
    const b=await body(req,16*1024*1024);return json(res,200,await content.draft(b.version,b.document));
   }
   if(u.pathname==='/api/admin/content/publish'&&req.method==='POST'){
    const b=await body(req);return json(res,200,await content.publish(b.version));
   }
   if(u.pathname==='/api/admin/content/discard'&&req.method==='POST'){
    const b=await body(req);return json(res,200,await content.discard(b.version));
   }
   const data=await getData(cfg);const {db}=data;
   const term=u.searchParams.get('period')||db.periods[0]||'all';
   if(term!=='all'&&!db.periods.includes(term))return json(res,400,{error:'此年度不存在。'});
   if(u.pathname==='/api/leaderboard')return json(res,200,{...publicRanking(db,term,cfg.publicStudentNumbers!==false),periods:db.periods,source:data.source,asOf:new Date(data.time).toISOString()});
   if(u.pathname==='/api/members/search'){const q=(u.searchParams.get('q')||'').trim();if(q.length>100)return json(res,400,{error:'搜索内容太长。'});return json(res,200,{rows:searchMembers(db,term,q,cfg.publicStudentNumbers!==false),period:term});}
   if(u.pathname.startsWith('/api/members/')){const p=publicProfile(db,decodeURIComponent(u.pathname.split('/').at(-1)),term,cfg.publicStudentNumbers!==false);return json(res,p?200:404,p??{error:'未找到会员'});}
   if(u.pathname==='/api/admin/profile'){const p=privateProfile(db,u.searchParams.get('tp')||'');return json(res,p?200:404,p??{error:'未找到会员'});}
   if(u.pathname==='/api/admin/database'){
    const view=u.searchParams.get('sheet')||'members';
    const selected={members:SHEETS.members,events:SHEETS.events,certificates:SHEETS.certificates,...Object.fromEntries(SHEETS.annual.map((sheet,i)=>['year'+i,sheet]))};
    if(view==='issues')return json(res,200,{rows:db.issues,columns:[...new Set(db.issues.flatMap(Object.keys))],total:db.issues.length});
    const table=data.book[selected[view]];if(!table)return json(res,400,{error:'不存在的数据库'});
    // Admin-only raw data, not returned by public endpoints.
    const page=Math.max(1,Number(u.searchParams.get('page'))||1),limit=50;
    const columns=table[1]??[];const raw=table.slice(2).filter(r=>r.some(Boolean));
    return json(res,200,{columns,rows:raw.slice((page-1)*limit,page*limit),total:raw.length,page});
   }
   return json(res,404,{error:'Not found'});
  }
  if(req.method!=='GET'&&req.method!=='HEAD')return json(res,405,{error:'Method not allowed'});
  // Only explicit public team media and built output are served. Public team
  // assets are read directly every request, so replacing PNGs is immediately visible.
  const decoded=decodeURIComponent(u.pathname);
  const editable=/^\/component\/(?:team_selction\/(?:orchestra|dance|diabolo|debate|media|calligraphy|drums)_select_(?:light|dark)\.png|team_contacts\.json|drums_team_photo\.webp)$/.test(decoded)||decoded==='/fonts/KEHUA-BANGSHU.woff2';
  if(editable){
   if(decoded==='/fonts/KEHUA-BANGSHU.woff2'&&!await fontStatus())return json(res,404,{error:'有效的 WOFF2 字体尚未安装 / Valid WOFF2 font not installed'});
   try{const file=path.join(root,'public',decoded.slice(1));const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});return res.end(req.method==='HEAD'?undefined:bytes)}catch(e){if(e.code!=='ENOENT')throw e;if(decoded.startsWith('/component/'))return json(res,404,{error:'素材文件不存在'});return json(res,404,{error:'字体文件未安装'});}
  }
  const dist=path.join(root,'dist');let f=path.resolve(dist,'.'+decoded);
  if(f!==dist&&!f.startsWith(dist+path.sep))return json(res,403,{error:'Forbidden'});
  if(f===dist)f=path.join(dist,'index.html');
  let bytes;try{bytes=await fs.readFile(f)}catch{f=path.join(dist,'index.html');try{bytes=await fs.readFile(f)}catch{return json(res,404,{error:'请先 npm run build 或通过 npm run dev 打开网站。'})}}
  res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':f.endsWith('.html')?'no-store':'no-cache','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:bytes);
 }catch(e){if(e.status)return json(res,e.status,{error:e.message});console.error('Request error:',e.message);json(res,503,{error:'数据库暂时无法读取。请检查后端工作表、配置及读取权限。'});}
});
const port=Number(process.env.API_PORT||process.env.PORT||8787),host=process.env.API_HOST||(process.env.RENDER?'0.0.0.0':'127.0.0.1');
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'APUCLCS: 端口 '+port+' 已被占用。请先停止旧服务器再执行 npm start。 / Port already in use.':e.message);process.exitCode=1;});
server.listen(port,host,()=>console.log('APUCLCS database server http://'+host+':'+port));
