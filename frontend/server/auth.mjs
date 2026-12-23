import {createHash,randomBytes,timingSafeEqual} from 'node:crypto';
const digest=value=>createHash('sha256').update(value,'utf8').digest();
const equal=(a,b)=>timingSafeEqual(digest(a),digest(b));
const fail=(status,message)=>Object.assign(Error(message),{status});
export function createAdminAuth({now=()=>Date.now(),ttl=8*60*60*1000,limit=10,windowMs=60000}={}){
 const sessions=new Map(),attempts=new Map();
 function configured(cfg){return typeof cfg?.adminPassword==='string'&&cfg.adminPassword.length>=12}
 function cleanup(){const time=now();for(const [key,item] of sessions)if(item.expires<=time)sessions.delete(key);for(const [key,item] of attempts)if(item.until<=time)attempts.delete(key)}
 function login(password,cfg,ip='local'){
  cleanup();
  if(!configured(cfg))throw fail(503,'管理员登录暂时不可用，请联系网站负责人。 / Admin sign-in is unavailable.');
  const prior=attempts.get(ip);if(prior&&prior.count>=limit)throw fail(429,'登录尝试过多，请等待一分钟再试。 / Too many attempts. Try again in one minute.');
  if(typeof password!=='string'||password.length>512||!equal(password,cfg.adminPassword)){
   attempts.set(ip,{count:(prior?.count||0)+1,until:prior?.until||now()+windowMs});throw fail(401,'管理员密码不正确。 / Incorrect admin password.');
  }
  attempts.delete(ip);
  if(sessions.size>=256)sessions.delete(sessions.keys().next().value);
  const token=randomBytes(32).toString('hex');
  sessions.set(token,{expires:now()+ttl,fingerprint:digest(cfg.adminPassword)});return token;
 }
 function tokenFrom(req){const value=req.headers.authorization||'';return /^Bearer [a-f0-9]{64}$/.test(value)?value.slice(7):''}
 function allowed(req,cfg){cleanup();const token=tokenFrom(req),session=sessions.get(token);if(!session||!configured(cfg))return false;
  if(!timingSafeEqual(session.fingerprint,digest(cfg.adminPassword))){sessions.delete(token);return false}return true;
 }
 function logout(req){sessions.delete(tokenFrom(req))}
 return {login,allowed,logout};
}
