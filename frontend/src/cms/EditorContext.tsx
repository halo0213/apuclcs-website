import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from 'react';
import {blankDocument,type ContentDocument,type ContentState} from './types';
type EditorValue={document:ContentDocument;editing:boolean;authorized:boolean;busy:boolean;hasDraft:boolean;status:string;error:string;login:(p:string)=>Promise<void>;setEditing:(b:boolean)=>void;logout:()=>void;save:(doc:ContentDocument)=>Promise<void>;publish:()=>Promise<void>;discard:()=>Promise<void>;adminRequest:<T>(url:string)=>Promise<T>};
const fallback:EditorValue={document:blankDocument(),editing:false,authorized:false,busy:false,hasDraft:false,status:'',error:'',login:async()=>{},setEditing:()=>{},logout:()=>{},save:async()=>{},publish:async()=>{},discard:async()=>{},adminRequest:async()=>{throw Error('请登入管理员账号')}};
const Context=createContext<EditorValue>(fallback);
export function useEditor(){return useContext(Context)}
class ApiError extends Error{ status:number;constructor(message:string,status:number){super(message);this.status=status} }
async function request<T>(url:string,token='',method='GET',body?:unknown):Promise<T>{
 let r:Response;try{r=await fetch(url,{method,headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body!==undefined?JSON.stringify(body):undefined,cache:'no-store'})}
 catch{throw Error('无法连接服务器。请用 npm start 启动，并打开 http://127.0.0.1:8787。 / Server unavailable.')}
 if(r.status===404)throw new ApiError('当前后端版本过旧或端口不正确。请停止旧服务器，执行 npm start，打开 http://127.0.0.1:8787。 / Update the server.',404);
 let b;try{b=await r.json()}catch{throw Error('当前页面未连接 V18 数据服务器。请停止旧服务器，运行 npm start，再打开 8787 端口。 / Backend unavailable.')}
 if(!r.ok)throw new ApiError(r.status===404?'当前后端版本过旧，请停止旧服务器并运行 npm start。 / Update the server.':b.error||'操作失败 / Request failed',r.status);
 return b as T;
}
export function EditorProvider({children}:{children:ReactNode}){
 const [published,setPublished]=useState<ContentDocument>(blankDocument);
 const [state,setState]=useState<ContentState|null>(null);
 const [editing,setEdit]=useState(false),[busy,setBusy]=useState(false),[status,setStatus]=useState(''),[error,setError]=useState('');
 const token=useRef(''),lock=useRef(false),publicGeneration=useRef(0);
 useEffect(()=>{let mounted=true;async function refresh(){const generation=publicGeneration.current;try{const r=await request<{document:ContentDocument}>('/api/content');if(mounted&&r.document&&generation===publicGeneration.current)setPublished(r.document)}catch{/* legacy site remains available */}}refresh();const t=window.setInterval(refresh,20000);return()=>{mounted=false;window.clearInterval(t)}},[]);
 function clearSession(){token.current='';setState(null);setEdit(false);setStatus('')}
 async function login(p:string){if(lock.current)throw Error('正在验证，请稍候');lock.current=true;setBusy(true);setError('');try{
  const next=await request<{token:string;state:ContentState}>('/api/admin/login','','POST',{password:p});
  if(!next.token||!next.state?.published)throw Error('服务器版本不匹配，请重新启动 V18。');
  token.current=next.token;publicGeneration.current++;setState(next.state);setPublished(next.state.published);setEdit(true);setStatus(next.state.draft?'已恢复未发布草稿 / Draft restored':'已登入编辑模式 / Editing enabled');
 }catch(e){setError(String((e as Error).message));throw e}finally{lock.current=false;setBusy(false)}}
 async function operation(url:string,method:string,body:unknown,message:string){if(!token.current||!state||lock.current)throw Error('请先登入或等待操作完成');lock.current=true;setBusy(true);setError('');try{const next=await request<ContentState>(url,token.current,method,body);publicGeneration.current++;setState(next);setPublished(next.published);setStatus(message)}catch(e){if(e instanceof ApiError&&e.status===401)clearSession();setError(String((e as Error).message));throw e}finally{lock.current=false;setBusy(false)}}
 async function save(doc:ContentDocument){await operation('/api/admin/content/draft','PUT',{version:state?.version,document:doc},'草稿已保存，仅管理员可见 / Draft saved')}
 async function publish(){await operation('/api/admin/content/publish','POST',{version:state?.version},'已正式发布 / Published')}
 async function discard(){await operation('/api/admin/content/discard','POST',{version:state?.version},'草稿已放弃 / Draft discarded')}
 function logout(){if(lock.current)return;const old=token.current;clearSession();setError('');if(old)void request('/api/admin/logout',old,'POST').catch(()=>{})}
 async function adminRequest<T>(url:string):Promise<T>{if(!token.current)throw Error('请重新登入管理员账号');try{return await request<T>(url,token.current)}catch(e){if(e instanceof ApiError&&e.status===401){clearSession();setError(e.message)}throw e}}
 return <Context.Provider value={{document:editing&&state?(state.draft||state.published):published,editing:editing&&!!state,authorized:!!state,busy,hasDraft:!!state?.draft,status,error,login,logout,setEditing:b=>setEdit(b&&!!state),save,publish,discard,adminRequest}}>{children}</Context.Provider>
}
