import "./responsive-sizing.css";
import { TeamContactProvider, TeamHeader } from "./TeamPageParts";
import {TeamStandardExtras} from './TeamPageParts';
import {TeamActivities} from '../FeatureAndTeamActivities';
import { useEffect, useState, type ComponentType } from "react";

// The team pages come from the old site, which had separate desktop and
// mobile layouts and switched between them below this width
const MOBILE_MAX_WIDTH = 1024;

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < MOBILE_MAX_WIDTH);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < MOBILE_MAX_WIDTH);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return isMobile;
};

type TeamLayoutProps = {
  slug: string;
  desktop: ComponentType;
  mobile: ComponentType;
};

const TeamLayout = ({ slug, desktop: Desktop, mobile: Mobile }: TeamLayoutProps) => {
  const isMobile = useIsMobile();

  // Ma Shan Zheng was the old site's body font, which these pages rely on
  return (
    <div className={`clcs-sized-team clcs-team--${slug} ${isMobile ? "clcs-sized-team-mobile" : "clcs-sized-team-desktop"}`}>
      <TeamContactProvider slug={slug}><TeamHeader slug={slug}/><div className="clcs-team-chapters">{isMobile ? <Mobile /> : <Desktop />}<div className="clcs-team-chapter" data-team-chapter="activities"><TeamActivities slug={slug}/></div><TeamStandardExtras slug={slug}/></div></TeamContactProvider>
    </div>
  );
};

export default TeamLayout;
