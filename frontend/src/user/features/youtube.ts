export function youtubeVideoId(value:string){
 try{
  const url=new URL(value);
  const hostname=url.hostname.toLowerCase().replace(/^www\./,'').replace(/^m\./,'');
  let candidate='';
  if(hostname==='youtu.be')candidate=url.pathname.split('/')[1]||'';
  if(hostname==='youtube.com'||hostname==='youtube-nocookie.com'){
   const parts=url.pathname.split('/').filter(Boolean);
   candidate=parts[0]==='watch'?url.searchParams.get('v')||'':['shorts','live','embed'].includes(parts[0])?parts[1]||'':'';
  }
  return /^[a-zA-Z0-9_-]{11}$/.test(candidate)?candidate:null;
 }catch{return null}
}
export const SOCIETY_YOUTUBE_CHANNEL='UCUyHUbdq3RTQO2vW5gvsLpA';
export const societyUploadsEmbed=(channelId=SOCIETY_YOUTUBE_CHANNEL)=>`https://www.youtube.com/embed/videoseries?list=UULF${channelId.slice(2)}`;
