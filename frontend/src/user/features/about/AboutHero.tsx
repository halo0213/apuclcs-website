import { Link } from "react-router-dom";
import ThreeLogoPlane from "../../../component/threelogoplane/threelogoplane";
import { teams } from "../teamdata";
import "./AboutHero.css";

const LOGO_SRC = "/clcs_logo.webp";

const ACTIVITY_LINKS = [
  { zh: "大型活动", en: "Major Events" },
  { zh: "迎新会", en: "Orientation" },
  { zh: "小组活动", en: "Group Activities" },
];

interface Props {
  description: string;
}

const AboutHero = ({ description }: Props) => {
  return (
    <section className="about-hero">
      {/* Desktop: description | 3D logo with orbiting teams | activity links */}
      <div className="about-hero-desktop">
        <div className="about-hero-desc font-wenkai">{description}</div>

        <div className="about-hero-stage">
          <div className="about-hero-stage-logo">
            <ThreeLogoPlane src={LOGO_SRC} />
          </div>
          <div className="about-hero-team-list">
          {teams.map((team) => (
              <Link
                key={team.slug}
                to={`/#team-${team.slug}`}
                className="about-hero-cascade-item"
              >
                <img className="about-hero-team-logo" src={`/logo/team/${team.slug}_logo_light.png`} alt="" loading="lazy"/>
                <span className="about-hero-cascade-label">
                  <span className="zh">{team.zh}</span>
                  <span className="en">{team.en}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="about-hero-activities">
          <div className="about-hero-activities-title">活动</div>
          {ACTIVITY_LINKS.map((a) => (
            <Link viewTransition key={a.zh} to="/#events" className="about-hero-activity-row">
              <span className="about-hero-activity-dot" />
              <span className="about-hero-activity-label">
                <span className="zh">{a.zh}</span>
                <span className="en">{a.en}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile: logo on top, description below, teams / activities side by side */}
      <div className="about-hero-mobile">
        <div className="about-hero-mobile-logo">
          <ThreeLogoPlane src={LOGO_SRC} />
        </div>

        <div className="about-hero-mobile-desc font-wenkai">{description}</div>

        <div className="about-hero-mobile-lists">
          <ul className="about-hero-mobile-list">
            {teams.map((team) => (
              <li key={team.slug}>
                <Link viewTransition to={`/#team-${team.slug}`}>
                  <img
                    src={team.slug==='drums'?'/logo/team/drums_logo_light.png':`/logo/team/${team.slug}_logo_light.png`}
                    alt=""
                    aria-hidden="true"
                    className="about-hero-mobile-team-logo"
                  />
                  <span className="about-hero-mobile-label">
                    <span className="zh">{team.zh}</span>
                    <span className="en">{team.en}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="about-hero-mobile-list">
            {ACTIVITY_LINKS.map((a) => (
              <li key={a.zh}>
                <Link viewTransition to="/#events">
                  <span className="about-hero-mobile-label">
                    <span className="zh">{a.zh}</span>
                    <span className="en">{a.en}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
