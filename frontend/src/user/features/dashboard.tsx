import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Info, Sparkles, ShoppingBag } from 'lucide-react';
import { useAnnouncements, type Announcement } from './announcements';
import { teams } from './teamdata';
import './team-bookmarks.css';
import './v24-interactions.css';
import { TeamHeader, TeamSectionHeading, TrainingPending, TeamEditable, TeamStandardExtras } from './teams/TeamPageParts';
import {TeamActivities} from './FeatureAndTeamActivities';
import CommitteeRoster from './teams/CommitteeRoster';
import GroupCarousel from './teams/components/Group_Carousel';
import { SOCIAL_LINKS, MAP_LINKS } from '../../component/footer/footer';
import AboutPage from './aboutpage';
import { LeaderboardPreview } from './members';
import { EventEdit } from '../../cms/EventEditor';
import { useEditor } from '../../cms/EditorContext';
import { Bi, EditableRegion } from '../../cms/EditorUI';
import { blankBlock, eventDateLabel, whatsappLink, type ContentEvent } from '../../cms/types';
import {formatPhoneDisplay} from '../../cms/phone-format';
import { localDay, selectDashboardEvents } from './event-selection';

function NoticeSlider({items,events}: {items: Announcement[];events:ContentEvent[]}) {
  const noticeSlides = items;
  const {editing}=useEditor();
  const [slide,setSlide] = useState(0);
  const [paused,setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hover,setHover] = useState(false);
  const [focused,setFocused] = useState(false);
  const [ready,setReady] = useState(false);
  const touchStart = useRef<number | null>(null);
  const count = noticeSlides.length;
  const active = count ? slide % count : 0;
  useEffect(() => { const timer = window.setTimeout(() => setReady(true), 3100); return () => window.clearTimeout(timer); }, []);
  useEffect(() => {
    if (!ready || paused || hover || focused || editing || count < 2) return;
    const timer = window.setTimeout(() => setSlide(i => (i+1)%count), 5000);
    return () => window.clearTimeout(timer);
  }, [ready,paused,hover,focused,editing,slide,count]);
  const move = (step:number) => setSlide(i => (i+step+count)%count);
  if (!count) return <div className="clcs-empty">暂无重要事项，敬请期待。</div>;
  return <><section className="clcs-banner" aria-label="近期重要事项" aria-roledescription="轮播" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={e => {if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)}} onTouchStart={e => {touchStart.current=e.touches[0].clientX}} onTouchEnd={e => {if(touchStart.current !== null){const dx=e.changedTouches[0].clientX-touchStart.current;if(Math.abs(dx)>45)move(dx<0?1:-1);touchStart.current=null}}}>
    <div className="clcs-banner-slides">
      {noticeSlides.map((item,i) => <article key={item.id} className={`clcs-banner-slide${i===active?' is-current':''}`} aria-hidden={i!==active}>
        <div className="clcs-banner-backdrop" style={{backgroundImage:item.poster ? `url(${JSON.stringify(item.poster)})` : undefined}} />
        <div className="clcs-banner-content">
          <div className="clcs-banner-copy"><span className="clcs-banner-kicker">{item.category + '资讯'}</span><h2>{item.title}</h2>{item.titleEn&&<span className="cms-english">{item.titleEn}</span>}<small>{eventDateLabel(item) || '学会公告'}</small><p>{item.description}</p><Link viewTransition tabIndex={i===active?0:-1} to={item.to} className="clcs-banner-cta">查看详情<ArrowRight size={15}/></Link></div>
          <div className="clcs-banner-poster">{item.poster ? <Link viewTransition tabIndex={i===active?0:-1} to={item.to} aria-label={`${item.title}详情`}><img src={item.poster} alt={`${item.title}${item.sample?'（示例海报）':''}`} draggable={false}/></Link> : <div className="clcs-poster-empty">APU CLCS</div>}{item.sample && <span className="clcs-poster-caption">示例海报 · 非正式公告</span>}</div>
        </div>
      </article>)}
    </div>
    <button type="button" className="clcs-banner-arrow prev" onClick={() => move(-1)} aria-label="上一张">‹</button><button type="button" className="clcs-banner-arrow next" onClick={() => move(1)} aria-label="下一张">›</button>
    <div className="clcs-banner-controls"><span className="clcs-banner-count">{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span><div className="clcs-banner-dots">{noticeSlides.map((item,i) => <button type="button" key={item.id} className={i===active?'is-current':''} aria-label={`第${i+1}张：${item.title}`} aria-pressed={i===active} onClick={() => setSlide(i)}/>)}</div><button className="clcs-banner-pause" type="button" onClick={() => setPaused(p=>!p)} aria-label={paused?'播放轮播':'暂停轮播'}>{paused?'▶':'Ⅱ'}</button></div>
  </section><div className="cms-inline"><EventEdit event={noticeSlides[active]} events={events} label="编辑此活动 / Edit event"/><EventEdit events={events} label="新增活动 / Add event"/></div></>;
}

function TeamGrid({home=false}:{home?:boolean}) {
  const navigate=useNavigate();
  const opening=useRef(false);
  function enterTeam(event:React.MouseEvent<HTMLAnchorElement>,slug:string){
    if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();if(opening.current)return;opening.current=true;
    const destination='/'+slug;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!HTMLElement.prototype.animate){navigate(destination);opening.current=false;return}
    const source=event.currentTarget.getBoundingClientRect();
    const veil=document.createElement('div');veil.className='clcs-bookmark-journey';veil.style.opacity='0';
    const art=document.createElement('img');art.className='clcs-bookmark-journey-art';art.src='/component/team_selction/'+slug+'_select_dark.png';art.alt='';
    Object.assign(art.style,{left:source.left+'px',top:source.top+'px',width:source.width+'px',height:source.height+'px'});
    document.body.append(veil,art);
    const opts={duration:440,easing:'cubic-bezier(.2,.82,.2,1)',fill:'forwards' as const};
    veil.animate([{opacity:0},{opacity:1}],{...opts,duration:250});
    const zoom=art.animate([{left:source.left+'px',top:source.top+'px',width:source.width+'px',height:source.height+'px',objectFit:'contain',borderRadius:'18px'},{left:'0px',top:'0px',width:window.innerWidth+'px',height:window.innerHeight+'px',objectFit:'cover',borderRadius:'0px'}],opts);
    // Mount the destination behind the growing bookmark, so the page is ready
    // the instant the artwork fills the viewport instead of pausing there.
    let navigated=false,finished=false;
    const go=()=>{if(navigated)return;navigated=true;navigate(destination)};
    const finish=()=>{if(finished)return;finished=true;go();Promise.all([veil.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).finished,art.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).finished]).finally(()=>{veil.remove();art.remove();opening.current=false})};
    window.setTimeout(go,180);
    zoom.finished.then(finish,finish);
    window.setTimeout(finish,700);
  }
  return <section className="clcs-team-bookmarks" aria-labelledby="team-bookmark-title">
    <header className="clcs-team-bookmarks-header">{home?<h2 id="team-bookmark-title">学会小组</h2>:<h1 id="team-bookmark-title">学会小组</h1>}<span className="clcs-team-bookmarks-subtitle">CLCS Team</span></header>
    <div className="clcs-team-bookmarks-grid">{teams.map(team=><Link className="clcs-photo-bookmark" id={'team-'+team.slug} key={team.slug} to={'/'+team.slug} onClick={event=>enterTeam(event,team.slug)} aria-label={`进入${team.zh} · ${team.en}`}><img className="clcs-team-bookmark-original" src={`/component/team_selction/${team.slug}_select_light.png`} alt="" loading="eager"/><img className="clcs-team-bookmark-hover" src={`/component/team_selction/${team.slug}_select_dark.png`} alt="" aria-hidden="true" loading="eager"/></Link>)}</div>
  </section>;
}

export function DrumsTeam() {
  return <main className="clcs-sized-team clcs-team--drums v14-drums-page"><TeamHeader slug="drums"/><div className="clcs-team-chapters">
    <TeamEditable slug="drums" section="photos" zh="小组照片" en="Team photos"><GroupCarousel items={[{img:'/component/drums_team_photo.webp',title:'二十四节令鼓'}]}/></TeamEditable>
    <TeamEditable slug="drums" section="about" zh="关于我们" en="About the team" description="二十四节令鼓将中华文化、鼓乐和队形表演结合，以节奏与团队默契展现鼓乐之美。" descriptionEn="Combining Chinese culture, drumming and formation performance."><section className="v14-team-section"><TeamSectionHeading zh="关于我们" en="About CLCS 24Festive Drum Group"/><p>二十四节令鼓将中华文化、鼓乐和队形表演结合，以节奏与团队默契展现鼓乐之美。</p></section></TeamEditable>
    <TeamEditable slug="drums" section="highlights" zh="亮点与成就" en="Highlights & Achievements"><section className="v14-team-section"><TeamSectionHeading zh="亮点与成就" en="Highlights & Achievements"/><p className="v14-team-pending">活动与获奖资讯待学会公布。</p></section></TeamEditable>
    <div className="clcs-team-chapter" data-team-chapter="activities"><TeamActivities slug="drums"/></div>
    <TeamEditable slug="drums" section="training" zh="训练资讯" en="Training Information"><TrainingPending/></TeamEditable>
    <div className="clcs-team-chapter" data-team-chapter="committee"><CommitteeRoster region="team:drums:committee" zh="二十四节令鼓理事会" en="CLCS 24Festive Drum Group Committee" seeds={[]}/></div>
    <TeamStandardExtras slug="drums"/>
  </div></main>;
}

export function Dashboard() {
  const { items, events, source } = useAnnouncements();
  const {document}=useEditor();
  const product=document.products?.[0],feature=document.features?.[0];
  const [today,setToday]=useState(localDay);
  useEffect(()=>{const timer=window.setInterval(()=>setToday(localDay()),60000);return()=>window.clearInterval(timer)},[]);
  const {latest,slides}=selectDashboardEvents(items,today);
  return (<main className="clcs-dashboard clcs-page">
      <EditableRegion region="home:intro" zh="首页简介" en="Homepage introduction" initial={[{...blankBlock(),id:"home-intro",title:"首页",titleEn:"Overview",text:"发现学会最新活动，找到属于你的舞台。",textEn:"Discover our latest activities and find your stage."}]} hideHeading><div className="clcs-page-heading clcs-page-heading--compact clcs-home-heading"><div><p className="clcs-eyebrow">APU CLCS · 以文会友</p><h1>首页 <span>Overview</span></h1><p className="clcs-home-subtitle">发现学会最新活动，找到属于你的舞台。</p></div><span className="clcs-home-date">{new Intl.DateTimeFormat("zh-CN",{month:"long",day:"numeric",timeZone:"Asia/Kuala_Lumpur"}).format(new Date()) + " " + new Intl.DateTimeFormat("zh-CN",{weekday:"long",timeZone:"Asia/Kuala_Lumpur"}).format(new Date())}</span></div></EditableRegion>
      <div className="clcs-section-head clcs-banner-heading"><h2><Bi zh="近期重要事项" en="Featured announcements"/></h2><EventEdit events={events} label="新增活动 / Add event"/><Link viewTransition className="clcs-text-link" to="/events">全部活动 <ArrowRight size={15}/></Link></div>
      <NoticeSlider items={slides} events={events} />
      {source!=='live' && <p className="clcs-data-note">当前为示例资料，正式活动及海报以学会公告为准。</p>}
      <section className="clcs-section" id="events">
        <div className="clcs-section-head">
          <div>
            <p className="clcs-eyebrow">ALL EVENTS</p>
            <h2>所有活动</h2>
          </div>
          <EventEdit events={events} label="新增活动 / Add event"/><Link viewTransition className="clcs-text-link" to="/events">
            查看全部 <ArrowRight size={16} />
          </Link>
        </div>
        {!latest.length && <p className="clcs-empty">暂无活动。</p>}
        <div className="clcs-event-grid clcs-event-grid--dashboard">
          {latest.map((event) => (
            <div key={event.id} className="v15-home-event-wrap"><Link viewTransition to={event.to} className="clcs-event-tile">
              <div className="clcs-event-image"><div className="clcs-event-backdrop" style={event.poster ? {backgroundImage:`url(${JSON.stringify(event.poster)})`} : undefined}/>
                {event.poster ? <img src={event.poster} alt={`${event.title}${event.sample?'（示例海报）':''}`} loading="lazy" /> : <div className="clcs-poster-empty">暂无海报</div>}
              </div>
              <div className="clcs-event-body">
                <small>{event.date}{event.sample ? ' · 示例海报' : ''}</small>
                <strong>{event.title}</strong>{event.titleEn&&<small>{event.titleEn}</small>}
                <ArrowUpRight size={18} />
              </div>
            </Link><EventEdit event={event} events={events}/></div>
          ))}
        </div>
      </section>

      <section className="clcs-section" id="teams"><EditableRegion region="teams:selection" zh="学会小组" en="CLCS teams"><TeamGrid home/></EditableRegion></section>
      <section className="clcs-section" id="members" aria-labelledby="home-honor-title">
        <div className="clcs-section-head"><h2 id="home-honor-title"><Bi zh="会员中心" en="Member Centre"/></h2><Link viewTransition className="clcs-text-link" to="/members">进入会员中心 <ArrowRight size={16}/></Link></div>
        <LeaderboardPreview /><EditableRegion region="home:member-intro" zh="会员中心说明" en="Member centre information"/>
      </section>

      <div className="clcs-home-stories"><section className="clcs-section" id="features"><div className="clcs-section-head"><h2><Bi zh="学会特色" en="Society Highlights"/></h2><Link viewTransition className="clcs-text-link" to="/features">查看更多 <ArrowRight size={16}/></Link></div><Link viewTransition className="clcs-home-teaser" to="/features"><span className="clcs-home-teaser-icon"><Sparkles size={28}/></span><span><strong>{feature?.title||'创作、故事与精彩影片'}</strong><small>{feature?.description||'看看学会的影像作品和成员故事。'}</small></span><ArrowUpRight size={22}/></Link></section>
      <section className="clcs-section" id="merch"><div className="clcs-section-head"><h2><Bi zh="周边商品" en="Merchandise"/></h2><Link viewTransition className="clcs-text-link" to="/merch">查看商品 <ArrowRight size={16}/></Link></div><Link viewTransition className="clcs-home-teaser" to="/merch"><span className="clcs-home-teaser-icon clcs-merchandise-mark" aria-hidden="true"><ShoppingBag size={34}/><i>文</i></span><span><strong>{product?.title||'把学会的回忆带回家'}</strong><small>{product?.description||'探索华文学会的纪念周边与新商品。'}</small></span><ArrowUpRight size={22}/></Link></section>
      <section className="clcs-section" id="about" aria-labelledby="home-about-title">
        <div className="clcs-section-head"><h2 id="home-about-title"><Bi zh="关于我们" en="About Us"/></h2><Link viewTransition className="clcs-text-link" to="/about">了解更多 <ArrowRight size={16}/></Link></div>
        <EditableRegion region="home:about" zh="学会简介" en="About the society" initial={[{...blankBlock(),id:"home-about",title:"亚太科技大学华文学会",titleEn:"APU Chinese Language & Culture Society",text:"以传承中华文化、推广华文为宗旨，通过文化、语言与艺术活动，促进校园多元文化交流。",textEn:"Promoting Chinese culture and language through cultural, language and arts activities."}]} hideHeading><Link viewTransition to="/about" className="clcs-home-teaser"><img src="/logo/clcs_logo.webp" alt="" loading="lazy"/><span><strong>亚太科技大学华文学会</strong><small>以传承中华文化、推广华文为宗旨，通过文化、语言与艺术活动，促进校园多元文化交流。</small></span><ArrowUpRight size={22}/></Link></EditableRegion>
      </section></div>
    </main>
  );
}

export function TeamsHub() {
  return <main className="clcs-page clcs-teams-hub"><TeamGrid /></main>;
}

export function AboutHub() {
  return <>
    <section className="clcs-page clcs-about-hub">
      <header className="clcs-page-heading"><div><p className="clcs-eyebrow">ABOUT CLCS</p><h1>关于我们 <span>About CLCS</span></h1></div><Info size={25}/></header>
      <section id="history" className="clcs-history-section">
        <div className="clcs-section-head"><div><p className="clcs-eyebrow">OUR STORY</p><h2>学会历史</h2><p>Society History</p></div></div>
        <EditableRegion region="about:history" zh="学会历史内容" en="Society history" initial={[{...blankBlock(),id:'history-intro',title:'传承与相遇',titleEn:'Our story',text:'从语言到艺术，从交流到舞台，华文学会陪伴一届又一届会员探索中华文化。',textEn:'A shared space for language, arts and Chinese cultural exchange.'}]}><article className="clcs-history-intro"><p className="clcs-eyebrow">OUR STORY</p><h3>传承与相遇</h3><p>从语言到艺术，从交流到舞台，华文学会陪伴一届又一届会员探索中华文化。</p><small>A shared space for language, arts and Chinese cultural exchange.</small></article></EditableRegion>
      </section>
    </section>
    <AboutPage />
  </>;
}

export function CompactFooter() {
  const social = [...SOCIAL_LINKS, {icon:'/logo/socialMedia/gm.webp',alt:'Email',href:'mailto:apuclcs@gmail.com'}];
  const contacts = [
    {role:'主席', name:'黄蓉萱', number:'+6019-474 0326', wa:'60194740326'},
    {role:'副主席', name:'黄荟恩', number:'+6017-322 7201', wa:'60173227201'},
    {role:'副主席', name:'苏文毅', number:'+6014-950 3114', wa:'60149503114'},
    {role:'秘书', name:'叶千惠', number:'+6018-212 4065', wa:'60182124065'},
  ];
  return <footer className="clcs-site-footer clcs-v9-footer"><div className="clcs-footer-layout">
    <div className="clcs-footer-brand"><Link viewTransition to="/" className="clcs-footer-marks"><img src="/logo/apu_logo.webp" alt="APU"/><img src="/logo/clcs_logo.webp" alt="CLCS"/><strong>APU CLCS</strong></Link><h2>亚太科技大学华文学会</h2><p>Asia Pacific University Chinese Language &amp; Culture Society</p><EditableRegion region="footer:social" zh="社交平台" en="Social media" compact hideHeading initial={social.map((item,i)=>({...blankBlock("link"),id:"social-"+i,title:item.alt,titleEn:item.alt,link:item.href,image:item.icon}))} renderCustom={blocks=><div className="clcs-footer-icons">{blocks.filter(item=>item.link).map(item=><a key={item.id} href={item.link} target={item.link.startsWith('http')?'_blank':undefined} rel="noreferrer" aria-label={item.title||item.titleEn} title={item.title||item.titleEn}>{item.image?<img src={item.image} alt=""/>:<span>{item.title.slice(0,2)}</span>}</a>)}</div>}><div className="clcs-footer-icons">{social.map(item=><a key={item.alt} href={item.href} target={item.href.startsWith('http')?'_blank':undefined} rel="noreferrer" aria-label={item.alt} title={item.alt}><img src={item.icon} alt=""/></a>)}</div></EditableRegion>
      <h3 className="clcs-address-title"><Bi zh="华文学会活动地址" en="Activity Location"/></h3><EditableRegion region="footer:maps" zh="导航链接" en="Map links" compact hideHeading initial={MAP_LINKS.map((item,i)=>({...blankBlock("link"),id:"map-"+i,title:item.alt,titleEn:item.alt,link:item.href,image:item.icon||""}))} renderCustom={blocks=><div className="clcs-footer-maps">{blocks.filter(item=>item.link).map(item=><a key={item.id} href={item.link} target="_blank" rel="noreferrer">{item.image?<img src={item.image} alt=""/>:<MapPin size={15}/>}<span>{item.title==='Google Map'?'Google Maps':item.title}</span></a>)}</div>}><div className="clcs-footer-maps">{MAP_LINKS.map(item=><a key={item.alt} href={item.href} target="_blank" rel="noreferrer">{item.alt==='Google Map'?<MapPin size={15}/>:<img src={item.icon} alt=""/>}{item.alt==='Google Map'?'Google Maps':item.alt}</a>)}</div></EditableRegion></div>
    <div className="clcs-footer-column"><h3><Bi zh="网站导航" en="Navigation"/></h3>{[{to:'/',label:'首页'},{to:'/events',label:'学会活动'},{to:'/teams',label:'学会小组'},{to:'/members',label:'会员中心'},{to:'/features',label:'学会特色'},{to:'/merch',label:'周边商品'},{to:'/about',label:'关于我们'}].map(item=><Link viewTransition key={item.to} to={item.to}>{item.label}</Link>)}</div>
    <div className="clcs-footer-column"><h3><Bi zh="学会小组" en="CLCS Teams"/></h3>{teams.map(team=><Link viewTransition key={team.slug} to={'/#team-'+team.slug}>{team.zh}</Link>)}</div>
    <div className="clcs-footer-column clcs-footer-contact" id="clcs-contact"><h3><Bi zh="联系我们" en="Contact Us"/></h3><a href="mailto:apuclcs@gmail.com">apuclcs@gmail.com</a><p>如有任何问题欢迎联络我们 / For enquiries, contact us.</p><EditableRegion region="footer:contacts" zh="联系人员" en="Contact persons" compact hideHeading initial={contacts.map((p,i)=>({...blankBlock('contact'),id:'footer-'+i,title:p.role,titleEn:p.role==='主席'?'President':p.role==='秘书'?'Secretary':'Vice President',name:p.name,phone:p.number,link:'https://wa.me/'+p.wa}))} renderCustom={blocks=><div className="clcs-contact-list">{blocks.filter(person=>person.kind==='contact').map(person=><div key={person.id}><span>{person.title} · {person.name}</span>{whatsappLink(person.phone)&&<a href={whatsappLink(person.phone)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${person.name}`}>{formatPhoneDisplay(person.phone)}</a>}</div>)}</div>}><div className="clcs-contact-list">{contacts.map(person=><div key={person.wa}><span>{person.role} · {person.name}</span><a href={`https://wa.me/${person.wa}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${person.name}`}>{formatPhoneDisplay(person.number)}</a></div>)}</div></EditableRegion></div>
    </div><EditableRegion region="footer:information" zh="底部联系与资讯" en="Footer information" compact/><div className="clcs-footer-copyright">© {new Date().getFullYear()} APU Chinese Language &amp; Culture Society. All rights reserved.</div></footer>;
}
