type Scope='event'|'committee'|'team';
const presets:Record<Scope,readonly [string,string][]>= {
 event:[['活动主席','Event Chairperson'],['活动副主席','Event Vice Chairperson'],['秘书','Secretary'],['财政','Treasurer'],['筹委','Organising Committee'],['志愿者','Volunteer']],
 committee:[['主席','President'],['副主席','Vice President'],['秘书','Secretary'],['财政','Treasurer'],['外务总监','Director of External Affairs'],['活动策划','Event Planning'],['华乐组','Orchestra Team'],['扯铃组','Diabolo Team'],['书法组','Calligraphy Team'],['媒体组','Media Team'],['二十四节令鼓队','24 Festive Drum Team'],['舞蹈组','Dance Team'],['辩论组','Debate Team'],['外务','External Affairs']],
 team:[['小组组长','Team Leader'],['副组长','Deputy Team Leader'],['秘书','Secretary'],['财政','Treasurer'],['宣传','Publicity'],['媒体','Media'],['美宣','Visual Design and Publicity'],['物流','Logistics']],
};

export function RolePresetField({scope,role,roleEn,onChange,required=false}:{scope:Scope;role:string;roleEn:string;onChange:(zh:string,en:string)=>void;required?:boolean}){
 const selected=presets[scope].find(([zh,en])=>zh===role&&en===roleEn)?.[0]||'';
 return <><label className="cms-field"><span className="cms-bi"><span>常用职位</span><small>Choose a role, then edit below</small></span><select value={selected} onChange={e=>{const match=presets[scope].find(([zh])=>zh===e.target.value);if(match)onChange(match[0],match[1])}}><option value="">选择常用职位 / Select a role</option>{presets[scope].map(([zh,en])=><option value={zh} key={zh}>{zh} / {en}</option>)}</select></label><div className="cms-field-grid"><label className="cms-field"><span className="cms-bi"><span>职位（中文）</span><small>Role (Chinese)</small></span><input value={role} onChange={e=>onChange(e.target.value,roleEn)} required={required}/></label><label className="cms-field"><span className="cms-bi"><span>职位（英文）</span><small>Role (English)</small></span><input value={roleEn} onChange={e=>onChange(role,e.target.value)} required={required}/></label></div></>;
}
