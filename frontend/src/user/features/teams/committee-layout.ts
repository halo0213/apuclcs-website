export type RosterPerson={name:string;nameEn:string;title:string;text:string};
export function visiblePeople<T extends RosterPerson>(people:T[]){return people.filter(p=>{
 const name=(p.name||p.nameEn).trim();return !!name&&!/^(待公布|敬请期待|tba|vacant)$/i.test(name);
})}
export function rosterRows<T extends RosterPerson>(_group:string,people:T[]):T[][]{
 const lead=(person:T)=>/主席|组长|队长|团长/.test(person.title.trim())&&!person.title.trim().startsWith('副');
 if(_group==='决策层'){
  const tiers:T[][]=[[],[],[],[]];
  people.forEach(person=>{const role=person.title.trim();const tier=lead(person)?0:/副主席|外务总监/.test(role)?1:/财政|秘书/.test(role)?2:3;tiers[tier].push(person)});
  return tiers.filter(row=>row.length);
 }
 const leaders=people.filter(lead);
 const others=people.filter(person=>!lead(person));
 return leaders.length?[leaders,...(others.length?[others]:[])]:people.length?[people]:[];
}
