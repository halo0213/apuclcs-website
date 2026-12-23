import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CalendarDays, House, UsersRound, Info, Contact, ShoppingBag, Sparkles } from 'lucide-react';
import { teams } from '../../user/features/teamdata';
import '../appshell/appshell.css';
import SiteSettings from '../appshell/Settings';

const items = [
  { to: '/', label: '首页', en: 'Home', Icon: House },
  { to: '/events', label: '学会活动', en: 'Events', Icon: CalendarDays },
  { to: '/teams', label: '学会小组', en: 'Teams', Icon: UsersRound },
  { to: '/members', label: '会员中心', en: 'Member Centre', Icon: Contact },
  { to: '/features', label: '学会特色', en: 'Highlights', Icon: Sparkles },
  { to: '/merch', label: '周边商品', en: 'Merchandise', Icon: ShoppingBag },
  { to: '/about', label: '关于我们', en: 'About Us', Icon: Info },
];
const teamPaths = teams.map(t => `/${t.slug}`);

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const logoClicks = useRef({ count: 0, last: 0 });
  const { pathname } = location;
  const drawer = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [opened, setOpened] = useState(false);
  const active = pathname === '/' ? '/' : pathname === '/home/classic' ? '/'
    : pathname === '/honorChecker' || pathname.startsWith('/members') ? '/members'
    : pathname.startsWith('/events') ? '/events'
    : pathname.startsWith('/teams') || teamPaths.some(p => pathname === p || pathname.startsWith(p + '/')) ? '/teams'
    : pathname === '/merch' ? '/merch'
    : pathname === '/features' ? '/features'
    : ['/about', '/history'].includes(pathname) ? '/about' : '';

  function handleLogoClick() {
    const now = performance.now();
    const previous = logoClicks.current;
    const count = now - previous.last > 1200 ? 1 : previous.count + 1;
    logoClicks.current = { count, last: now };
    if (count >= 5) {
      logoClicks.current = { count: 0, last: 0 };
      closeDrawer();
      navigate('/admin');
    }
  }
  function closeDrawer() { drawer.current?.close(); }
  function openDrawer() {
    if (drawer.current && !drawer.current.open) {
      drawer.current.showModal();
      setOpened(true);
    }
  }
  useEffect(() => { drawer.current?.close(); }, [location.key]);
  useEffect(() => {
    if (!opened) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [opened]);

  return <>
    <header className="clcs-topbar">
      <div className="clcs-topbar-inner">
        <div className="clcs-brand-wrap">
          <button ref={menu} type="button" className="clcs-menu-trigger" aria-label="打开网站菜单" aria-controls="clcs-main-menu" aria-expanded={opened} onClick={openDrawer}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <div className="clcs-brand">
            <Link viewTransition to="/" className="clcs-brand-home" aria-label="返回首页"><img src="/logo/apu_logo.webp" alt="APU" className="clcs-apu-mark" /></Link>
            <button type="button" className="clcs-logo-button" onClick={handleLogoClick} aria-label="华文学会标志"><img src="/logo/clcs_logo.webp" alt="CLCS" /></button>
            <Link viewTransition to="/" className="clcs-brand-home"><span><strong>华文学会</strong><small>APU CLCS</small></span></Link>
          </div>
        </div>
        <SiteSettings />
      </div>
    </header>
    <dialog ref={drawer} id="clcs-main-menu" className="clcs-drawer" aria-labelledby="clcs-drawer-title" onClose={() => {setOpened(false); menu.current?.focus({preventScroll:true});}} onClick={e => {if(e.target === e.currentTarget) closeDrawer();}}>
      <div className="clcs-drawer-panel">
        <div className="clcs-drawer-header">
          <div className="clcs-drawer-logos"><img src="/logo/apu_logo.webp" alt="APU"/><button type="button" className="clcs-logo-button" onClick={handleLogoClick} aria-label="华文学会标志"><img src="/logo/clcs_logo.webp" alt="CLCS"/></button></div>
          <button type="button" className="clcs-menu-trigger" onClick={closeDrawer} aria-label="关闭网站菜单"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
          <div className="clcs-drawer-title"><strong id="clcs-drawer-title">亚太科技大学华文学会</strong><small>APU Chinese Language &amp; Culture Society</small></div>
        </div>
        <nav className="clcs-drawer-links" aria-label="网站主导航">
          {items.map(({to,label,en,Icon}) => <Link viewTransition key={to} to={to} onClick={closeDrawer} className={`clcs-drawer-link${active===to?' is-current':''}`} aria-current={active===to?'page':undefined}><Icon size={21} strokeWidth={1.75}/><span className="neo-nav-label">{label}<small>{en}</small></span><svg className="clcs-drawer-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></Link>)}
        </nav>
        <div className="clcs-drawer-foot"><span>以文会友 · 传承文化</span><small>APU CLCS</small></div>
      </div>
    </dialog>
  </>;
}
