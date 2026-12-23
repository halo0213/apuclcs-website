import { createHmac, randomBytes } from 'node:crypto';
const publicIdKey=randomBytes(32);
export const SHEETS = {
 members:'会员资料库(Admin Only)', events:'学会活动资料库(Admin Only)', certificates:'整合文凭系统(Admin Only)',
 annual:['25/26文凭系统(Admin Only)','24/25文凭系统(Admin Only)','23/24文凭系统(Admin Only)','<22/23文凭系统(Admin Only)']
};
export const REQUIRED={
 [SHEETS.members]:['TP_Number','Accessed_Date','English_Name','Chinese_Name','Member_Status'],
 [SHEETS.events]:['Event_Code','Event_Name_CH','Event_Name_EN','Event_Date','Event_Type'],
 [SHEETS.certificates]:['English_Name','Chinese_Name','Event_Code','Certificate_Category','Collection_Status']
};
const norm=v=>String(v??'').trim().normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
const str=v=>String(v??'').trim();
const code=v=>norm(v).replace(/\s+/g,'');
const valid=v=>v&&!['-','—','#n/a','#ref!','#error!'].includes(norm(v));
const idOf=tp=>createHmac('sha256',publicIdKey).update('apuclcs-member:'+norm(tp)).digest('hex').slice(0,20);
const termOf=s=>String(s||'').match(/(\d{2}\/\d{2})/)?.[1]??'';
const phone=v=>String(v??'').replace(/[^0-9]/g,'').replace(/^60/,'').replace(/^0+/,'');
const teams=[['Debate_Team','辩论组'],['Dance_Team','舞蹈组'],['Media_Team','媒体组'],['Diabolo_Team','扯铃组'],['Orchestra_Team','华乐组'],['Calligraphy_Team','书法组'],['Drum_Team','二十四节令鼓'],['Twenty_Four_Seasonal_Drums_Team','二十四节令鼓']];
export function rows(table,name,required=[]){
 if(!Array.isArray(table))throw Error('缺少工作表：'+name);
 if(table.slice(0,3).some(r=>r.some(v=>['#REF!','#ERROR!','#VALUE!'].includes(str(v)))))throw Error('工作表有导入错误：'+name);
 const headerIndex=table.slice(0,8).findIndex(r=>required.every(h=>r.some(v=>norm(v)===norm(h))));
 if(headerIndex<0)throw Error('没有找到必要字段：'+name+' · '+required.join(', '));
 const headers=table[headerIndex].map(str);
 return table.slice(headerIndex+1).map((row,i)=>Object.fromEntries([['_row',i+headerIndex+2],...headers.flatMap((h,j)=>h?[[h,row[j]??'']]:[])])).filter(r=>Object.keys(r).some(k=>k!=='_row'&&valid(r[k])));
}
export function dateOf(r){
 let d=Number(r.Format_Accessed_Day),m=Number(r.Format_Accessed_Month),y=Number(r.Format_Accessed_Year);
 if(!d||!m||!y){
  const s=str(r.Format_Accessed_Date||r.Accessed_Date);
  if(/^\d{4}-\d\d-\d\d/.test(s))return s.slice(0,10);
  const p=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if(!p)return '';[,m,d,y]=p.map(Number);
 }
 if(!Number.isInteger(y)||y<1900||y>2100||m<1||m>12||d<1||d>31)return '';
 const dt=new Date(Date.UTC(y,m-1,d));if(dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)return '';
 return dt.toISOString().slice(0,10);
}
const roleRules={
 BOD:[
  [20,/^(president|vice president(?: (?:of )?(?:\(?(?:internal|external)(?: affairs)?\)?))?|secretary|treasurer|director of external affairs?|主席|副主席|秘书|财政|外务总监)$/i],
  [16,/\bteam leader\b|^director\b|^head of department$|组长|总监/i],
  [12,/^assistant director\b|^deputy director\b|副总监/i],
  [10,/event organiser|external affairs|committee|member of|理事|外务|活动策划/i]
 ],
 TEAM:[[20,/assistant team leader|deputy team leader|vice team leader|副组长/i],[15,/secretary|treasurer|秘书|财政/i],[10,/committee|head of|officer|理事|组委|组员职位/i]],
 EVENT:[[20,/^(?:event )?(?:chairperson|chairman|chairwoman|president|vice president|secretary|treasurer|director|deputy director|project director|organising chairperson|event organiser|advisor)\b|决策层|筹委主席|筹委秘书|筹委财政|总协调|活动总监/i],[10,/committee|department|crew|organizing|organising|筹委|筹备|组员|组长/i],[5,/volunteer|志愿者/i],[5,/actor|performer|performance|dancer|musician|演员|表演者/i],[2,/participant|attendee|参与者|参加者/i]]
};
// Match more specific leadership before broad "team leader"; unknown labels are flagged, not guessed.
export function roleScore(kind,role,overrides={}){
 const exact=overrides[kind]?.[str(role)];if(Number.isFinite(exact)&&exact>=0&&exact<=(kind==='EVENT'?20:20))return exact;
 const list=roleRules[kind]??[];
 if(kind==='BOD'&&/assistant team leader|deputy team leader|vice team leader|副组长/i.test(role))return 0;
 if(kind==='BOD'&&/^(assistant|deputy|vice) director\b|副总监/i.test(role))return 12;
 if(kind==='EVENT'){
  // If actor/volunteer is part of a committee label, prefer the explicit event position.
  if(/^(?:stage show )?actor$|^(?:event )?volunteer$|^performer$/i.test(role))return 5;
 }
 if(kind==='TEAM'&&/^(?:(?!assistant|deputy|vice).)*\bteam leader\b|^组长$/i.test(role))return 0;
 return list.find(([,re])=>re.test(role))?.[0]??null;
}
function typeOf(c,event){
 const ec=norm(c.Event_Code);
 if(/^tbod/.test(ec)){const r=str(c.Certificate_Category);return /\bteam leader\b|^组长$/i.test(r)&&!/assistant|deputy|vice|副/i.test(r)?'BOD':'TEAM';}
 if(/^bod/.test(ec))return 'BOD';
 if(/^atm/.test(ec))return 'ACTIVE';
 if(/^tm\d/.test(ec))return 'MEMBERSHIP';
 if(norm(event?.Event_Type)==='bod')return 'BOD';
 if(norm(event?.Event_Type)==='team')return 'MEMBERSHIP';
 return 'EVENT';
}
export function assemble(book,options={}){
 const issues=[];
 const members=rows(book[SHEETS.members],SHEETS.members,REQUIRED[SHEETS.members]).filter(r=>valid(r.TP_Number)&&valid(r.English_Name));
 const events=rows(book[SHEETS.events],SHEETS.events,REQUIRED[SHEETS.events]).filter(r=>valid(r.Event_Code));
 const certs=rows(book[SHEETS.certificates],SHEETS.certificates,REQUIRED[SHEETS.certificates]);
 const eventMap=new Map(events.map(r=>[code(r.Event_Code),r]));
 const byName=new Map(), byTP=new Map();
 for(const m of members){
  if(byTP.has(norm(m.TP_Number))){issues.push({type:'duplicate_tp',row:m._row});continue;}
  const p={...m,id:idOf(m.TP_Number),records:[]};byTP.set(norm(m.TP_Number),p);
  const key=norm(m.English_Name);if(!byName.has(key))byName.set(key,[]);byName.get(key).push(p);
 }
 function resolve(c){
  let candidates=byName.get(norm(c.English_Name))??[];
  if(candidates.length>1){const exact=candidates.filter(m=>(valid(c.Chinese_Name)&&norm(c.Chinese_Name)===norm(m.Chinese_Name))||(valid(c.Email_Address)&&norm(c.Email_Address)===norm(m.Email_Address))||(phone(c.Phone_Number)&&phone(c.Phone_Number)===phone(m.Phone_Number)));if(exact.length===1)candidates=exact;}
  return candidates.length===1?candidates[0]:null;
 }
 const keyFor=(p,c)=>[p.id,code(c.Event_Code),norm(c.Certificate_Category)].join('|');
 const termMap=new Map(), annualRecords=new Map();
 for(const sheet of SHEETS.annual){
  if(!book[sheet])continue;
  const term=termOf(sheet);
  for(const c of rows(book[sheet],sheet,REQUIRED[SHEETS.certificates])){
   if(!valid(c.Event_Code)||!valid(c.Certificate_Category))continue;
   const p=resolve(c);if(!p)continue;
   const k=keyFor(p,c);const terms=termMap.get(k)??new Set();terms.add(term);termMap.set(k,terms);
   if(!annualRecords.has(k))annualRecords.set(k,{c,p,sheet});
  }
 }
 const seen=new Set();
 function accept(c,p,sheet){
  if(!valid(c.Event_Code)||!valid(c.Certificate_Category))return;
  if(!p){issues.push({type:'unmatched_or_ambiguous_member',sheet,row:c._row});return;}
  const k=keyFor(p,c);if(seen.has(k))return;seen.add(k);
  const event=eventMap.get(code(c.Event_Code));const kind=typeOf(c,event);
  let periods=[...(termMap.get(k)??[])];
  // Office/active/member records encode their term in their Event_Code; authoritative code takes precedence.
  const embedded=kind!=='EVENT'?termOf(c.Event_Code):'';
  if(embedded)periods=[embedded];
  // A record missing from annual tabs is not assigned to an arbitrary year.
  if(!periods.length)issues.push({type:'term_unmapped',sheet,row:c._row,eventCode:str(c.Event_Code)});
  if(periods.length>1)issues.push({type:'multiple_terms',sheet,row:c._row,eventCode:str(c.Event_Code)});
  if(!event)issues.push({type:'event_code_not_found',sheet,row:c._row,eventCode:str(c.Event_Code)});
  const scored=kind==='ACTIVE'?15:kind==='MEMBERSHIP'?0:roleScore(kind,str(c.Certificate_Category),options.roleOverrides);
  if(scored===null)issues.push({type:'role_unmapped',sheet,row:c._row,role:str(c.Certificate_Category),eventCode:str(c.Event_Code)});
  // Preserve all history as seen in source, but do not score records that cannot be verified against Event Database.
  const score=event?scored??0:0;
  p.records.push({eventCode:str(c.Event_Code),eventName:str(event?.Event_Name_CH||event?.Event_Name_EN||c.Event_Code),eventNameEN:str(event?.Event_Name_EN),eventDate:str(event?.Event_Date),role:str(c.Certificate_Category),kind,periods,score,certificateStatus:str(c.Collection_Status),collectionDate:str(c.Collection_Date),source:sheet,row:c._row,verified:!!event});
 }
 for(const c of certs)accept(c,resolve(c),SHEETS.certificates);
 // New yearly records not yet included in consolidation are surfaced rather than lost; duplicates not counted twice.
 for(const [k,{c,sheet}] of annualRecords)if(!seen.has(k))issues.push({type:'not_in_consolidated',sheet,row:c._row,eventCode:str(c.Event_Code)});
 const all=[...byTP.values()];
 const periods=[...new Set(all.flatMap(p=>p.records.flatMap(r=>r.periods)))].filter(Boolean).sort().reverse();
 return {all,periods,issues,events,memberRows:members,certRows:certs};
}
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
export function ranking(db,period='all'){
 const items=db.all.map(p=>{
  const records=p.records.filter(r=>period==='all'||(r.periods.length===1&&r.periods[0]===period));
  const buckets={BOD:new Map(),ACTIVE:new Map(),TEAM:new Map(),EVENT:new Map()};
  for(const r of records){
   const bucket=buckets[r.kind];if(!bucket||r.score<=0)continue;
   // Only the highest role within one event/term is counted, never repeated certificates.
   const key=r.kind==='BOD'||r.kind==='ACTIVE'?(r.periods.length===1?r.periods[0]:code(r.eventCode)):code(r.eventCode);
   bucket.set(key,Math.max(bucket.get(key)||0,r.score));
  }
  const sum=m=>[...m.values()].reduce((a,b)=>a+b,0);
  return {id:p.id,name:str(p.Chinese_Name)||str(p.English_Name),rawBod:sum(buckets.BOD),rawActive:sum(buckets.ACTIVE),rawGroup:sum(buckets.TEAM),raw:sum(buckets.EVENT),count:buckets.EVENT.size};
 });
 const maxima={bod:Math.max(0,...items.map(p=>p.rawBod)),activity:Math.max(0,...items.map(p=>p.raw)),active:Math.max(0,...items.map(p=>p.rawActive)),group:Math.max(0,...items.map(p=>p.rawGroup))};
 // All denominators come from the full selected period; raw points have no fixed ceiling.
 const weighted=(raw,max,weight)=>max?raw/max*weight:0;
 const eligible=items.filter(p=>p.rawBod+p.rawActive+p.rawGroup+p.raw>0);
 const sorted=eligible.map(p=>{
  const bod=weighted(p.rawBod,maxima.bod,20),activity=weighted(p.raw,maxima.activity,45),active=weighted(p.rawActive,maxima.active,15),group=weighted(p.rawGroup,maxima.group,20);
  return {...p,bod:round(bod),activity:round(activity),active:round(active),group:round(group),total:round(bod+activity+active+group)};
 }).sort((a,b)=>b.total-a.total||b.raw-a.raw||a.name.localeCompare(b.name,'zh'));
 sorted.forEach((p,i)=>p.rank=i&&p.total===sorted[i-1].total&&p.raw===sorted[i-1].raw?sorted[i-1].rank:i+1);
 return {maximum:maxima.activity,maxima,rows:sorted,period};
}

// Public directory exposes only the explicitly approved student identifier,
 // names and contribution data. Other student/contact fields stay admin-only.
const tpKey=value=>norm(value).replace(/[\s-]/g,'').replace(/^tp(?=\d+$)/,'');
function displayTP(member,showTP=true){
 const tp=str(member.TP_Number);if(showTP||!tp)return tp;
 return tp.length>4?tp.slice(0,2)+'••••'+tp.slice(-2):'••••';
}
function publicIdentity(member,showTP=true){
 return {id:member.id,name:str(member.Chinese_Name)||str(member.English_Name),englishName:str(member.English_Name),tpDisplay:displayTP(member,showTP)};
}
export function publicRanking(db,period='all',showTP=true){
 const result=ranking(db,period), byId=new Map(db.all.map(m=>[m.id,m]));
 return {...result,rows:result.rows.map(row=>({...row,...publicIdentity(byId.get(row.id),showTP)}))};
}
export function searchMembers(db,period='all',query='',showTP=true){
 const q=norm(query);if(!q)return [];
 const matches=db.all.filter(m=>norm(m.Chinese_Name).includes(q)||norm(m.English_Name).includes(q)||norm(m.English_Name).replace(/\s/g,'').includes(q.replace(/\s/g,''))||tpKey(m.TP_Number)===tpKey(query));
 const ranks=new Map(ranking(db,period).rows.map(r=>[r.id,r]));
 return matches.map(m=>({...publicIdentity(m,showTP),ranked:ranks.get(m.id)??null})).sort((a,b)=>(a.ranked?.rank??Infinity)-(b.ranked?.rank??Infinity)||a.name.localeCompare(b.name,'zh'));
}
export function publicProfile(db,id,period,showTP=true){
 const p=db.all.find(m=>m.id===id);
 if(!p)return null;
 const rank=ranking(db,period).rows.find(r=>r.id===id);
 return {...publicIdentity(p,showTP),rank:rank??null,records:p.records.filter(r=>period==='all'||(r.periods.length===1&&r.periods[0]===period)).map(({eventCode,eventName,eventNameEN,eventDate,role,kind,score,verified,periods})=>({eventCode,eventName,eventNameEN,eventDate,role,kind,score,verified,periods}))};
}
export function privateProfile(db,tp){
 const p=db.all.find(m=>norm(m.TP_Number)===norm(tp));if(!p)return null;
 const joined=dateOf(p);const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const days=joined?Math.max(0,Math.floor((Date.parse(today)-Date.parse(joined))/86400000)):null;
 return {...publicProfile(db,p.id,'all'),tp:str(p.TP_Number),joined,accessedDate:str(p.Accessed_Date),days,memberStatus:str(p.Member_Status),teams:[...new Set(teams.filter(([col])=>valid(p[col])).map(([,label])=>label))],records:p.records,certificate:{pending:p.records.filter(r=>norm(r.certificateStatus)==='uncollected').length,collected:p.records.filter(r=>norm(r.certificateStatus)==='collected').length,unknown:p.records.filter(r=>!['collected','uncollected'].includes(norm(r.certificateStatus))).length}};
}
