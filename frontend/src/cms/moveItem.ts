export function moveItem<T>(items:T[],i:number,n:number){const next=[...items],j=i+n;if(j>=0&&j<next.length)[next[i],next[j]]=[next[j],next[i]];return next}
