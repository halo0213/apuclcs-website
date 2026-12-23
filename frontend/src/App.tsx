import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Suspense, useEffect, useState, type CSSProperties } from "react";
import { AnnouncementDetail } from "./user/features/notifications";
import Navbar from "./component/navbar/navbar";
import Splash from "./component/appshell/Splash";
import SiteMotion from "./component/appshell/SiteMotion";
import Nienie from "./component/mascot/Nienie";
import { Dashboard, AboutHub, CompactFooter, DrumsTeam, TeamsHub } from "./user/features/dashboard";
import { EditorProvider } from "./cms/EditorContext";
import { useEditor } from "./cms/EditorContext";
import { EditorLogin, EditorToolbar, PageAdditions } from "./cms/EditorUI";
import PageCopyEditor from "./cms/PageCopyEditor";
import AdminHomePage from "./pages/adminhomepage";
import AdminDashboard from "./pages/AdminDashboard";
import EventPage from "./user/features/events/eventmainpage";
import EventDetailsPage from "./user/features/events/eventdetailspage";
import EventAllPage from "./user/features/events/eventallpage";

import MembersPage from "./user/features/members";

import { FeaturesPage } from "./user/features/FeatureAndTeamActivities";
import MerchPage from "./user/features/merchpage";
import OrchestraTeam from "./user/features/teams/OrchestraTeam";
import DanceTeam from "./user/features/teams/DanceTeam";
import DiaboloTeam from "./user/features/teams/DiaboloTeam";
import DebateTeam from "./user/features/teams/DebateTeam";
import MediaTeam from "./user/features/teams/MediaTeam";
import CalligraphyTeam from "./user/features/teams/CalligraphyTeam";
import CommitteeHistory from "./user/features/teams/CommitteeHistory";
import Logo3DDemoPage from "./user/features/logo3ddemo";
import './user/features/home/home-navigation.css';
import './user/features/v25-xian.css';
import './user/features/v26-art-direction.css';
import './user/features/v28-scene-depth.css';

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-8 h-8 border-2 border-black/20 border-t-black/60 rounded-full animate-spin" />
  </div>
);

// React Router keeps the previous page's scroll position on navigation,
// so reset to the top whenever the route changes
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      let pulse=0;
      const frame=window.requestAnimationFrame(()=>{
        const target=document.getElementById(hash.slice(1));if(!target)return;
        const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({block:'start',behavior:reduced?'auto':'smooth'});
        pulse=window.setTimeout(()=>{target.classList.remove('clcs-home-focus');void target.offsetWidth;target.classList.add('clcs-home-focus');window.setTimeout(()=>target.classList.remove('clcs-home-focus'),1500)},reduced?0:480);
      });
      return ()=>{window.cancelAnimationFrame(frame);window.clearTimeout(pulse)};
    } else { window.scrollTo(0, 0); }
  }, [pathname, hash, key]);
  return null;
};

const isAdminPath = (pathname: string) =>
  pathname === "/upload" || pathname === "/admin" || pathname.startsWith("/admin/");

function SceneBackdrop({pathname}:{pathname:string}){
  const ed=useEditor();
  const scene = pathname.startsWith('/events') || pathname.startsWith('/announcements') ? 'events'
    : pathname==='/teams' || ['/orchestra','/dance','/diabolo','/debate','/media','/drums','/calligraphy'].includes(pathname) ? 'teams'
    : pathname==='/members' ? 'members'
    : pathname==='/merch' ? 'merch'
    : pathname==='/features' ? 'features'
    : pathname==='/about' || pathname==='/committee/history' ? 'about' : 'home';
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      frame=0;
      const range=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      const progress=Math.min(1,Math.max(0,window.scrollY/range));
      document.documentElement.style.setProperty('--clcs-scene-position',`${(progress*100).toFixed(2)}%`);
      document.documentElement.style.setProperty('--clcs-scene-shift',`${(-progress*7).toFixed(2)}%`);
    };
    const schedule=()=>{if(!frame)frame=window.requestAnimationFrame(update)};
    update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.cancelAnimationFrame(frame)};
  },[scene,pathname]);
  const artwork=ed.document.regions['scene:'+scene]?.blocks[0]?.image;
  return <div className={'clcs-scene-layer clcs-scene--'+scene} style={artwork?{'--scene-image':`url(${JSON.stringify(artwork)})`} as CSSProperties:undefined} aria-hidden="true"/>;
}

const Layout = () => {
  const { pathname } = useLocation();
  const admin = isAdminPath(pathname);
  const [showInitialSplash] = useState(() => !admin);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <EditorToolbar />
      {!admin && <PageCopyEditor />}
      {showInitialSplash && <Splash /> }
      <div className={admin ? undefined : "clcs-public-body"}>
      {!admin && <SceneBackdrop pathname={pathname}/>}

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/home/classic" element={<Navigate to="/" replace />} />
          <Route path="/notifications" element={<Navigate to="/" replace />} />
          <Route path="/announcements/:id" element={<AnnouncementDetail />} />
          <Route path="/teams" element={<TeamsHub />} />
          <Route path="/events" element={<EventPage />} />
          <Route path="/events/all" element={<EventAllPage />} />
          <Route path="/events/:id" element={<AnnouncementDetail />} />
          <Route path="/events/:id/archive" element={<EventDetailsPage />} />
          <Route path="/about" element={<AboutHub />} />
          <Route path="/committee/history" element={<CommitteeHistory />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/honorChecker" element={<Navigate to="/members" replace />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/merch" element={<MerchPage />} />
          <Route path="/history" element={<Navigate to="/about#history" replace />} />
          <Route path="/orchestra" element={<OrchestraTeam />} />
          <Route path="/dance" element={<DanceTeam />} />
          <Route path="/diabolo" element={<DiaboloTeam />} />
          <Route path="/debate" element={<DebateTeam />} />
          <Route path="/media" element={<MediaTeam />} />
          <Route path="/drums" element={<DrumsTeam />} />
          <Route path="/calligraphy" element={<CalligraphyTeam />} />
          <Route path="/demo/logo3d" element={<Logo3DDemoPage />} />
          <Route path="/admin" element={<EditorLogin />} />
          <Route path="/admin/database" element={<AdminHomePage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/upload" element={<Navigate to="/admin" replace />} />
          <Route path="/admin/committee" element={<Navigate to="/admin" replace />} />
        </Routes>
      </Suspense>

      {!admin && <PageAdditions path={pathname} />}
      {!admin && <CompactFooter />}
      </div>
      {!admin && <><SiteMotion/><Nienie/></>}
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <EditorProvider><Layout /></EditorProvider>
  </BrowserRouter>
);

export default App;
