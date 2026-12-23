import { Link } from "react-router-dom";
import "./footer.css";

const NAV_LINKS = [
  { zh: "首页", en: "Home Page", to: "/" },
  { zh: "历史活动", en: "Past Events", to: "/events" },
  { zh: "学会资讯", en: "Society Information", to: "/info" },
  { zh: "理事会架构", en: "BOD Structure", to: "/commitee" },
  { zh: "荣誉榜", en: "Honor Hall", to: "/honorChecker" },
  { zh: "历史记录", en: "History Memories", to: "/history" },
  { zh: "周边商品", en: "Merchants", to: "/merch" },
];

const TEAM_LINKS = [
  { zh: "华乐组", en: "Orchestra Team", to: "/orchestra" },
  { zh: "舞蹈组", en: "Dance Team", to: "/dance" },
  { zh: "扯铃组", en: "Diabolo Team", to: "/diabolo" },
  { zh: "辩论组", en: "Debate Team", to: "/debate" },
  { zh: "媒体组", en: "Media Team", to: "/media" },
  { zh: "书法组", en: "Calligraphy Team", to: "/calligraphy" },
];

export const SOCIAL_LINKS = [
  { icon: "/logo/socialMedia/ig.webp", alt: "Instagram", href: "https://www.instagram.com/apuclcs" },
  { icon: "/logo/socialMedia/yt.webp", alt: "YouTube", href: "https://www.youtube.com/@APUCLCS" },
  { icon: "/logo/socialMedia/fb.webp", alt: "Facebook", href: "https://www.facebook.com/apuclcs" },
  { icon: "/logo/socialMedia/li.webp", alt: "LinkedIn", href: "https://www.linkedin.com/company/apuclcs" },
];

const CONTACT_LINKS = [
  { icon: "/logo/socialMedia/mg.webp", alt: "Instagram DM", href: "https://ig.me/m/apuclcs" },
  { icon: "/logo/socialMedia/gm.webp", alt: "Email", href: "mailto:apuclcs@gmail.com" },
];

export const MAP_LINKS = [
  {
    icon: "/logo/socialMedia/waze-logo.webp",
    alt: "Waze",
    href: "https://ul.waze.com/ul?venue_id=66650143.666501426.11060407&overview=yes",
  },
  { icon: "/logo/socialMedia/google-map.png", alt: "Google Map", href: "https://share.google/a5IsTVPu4YaluHoP9" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="footer-logos">
          <div className="footer-logo-box">
            <img src="/logo/apu_logo.webp" alt="APU" loading="lazy" />
          </div>
          <div className="footer-logo-box">
            <img src="/logo/clcs_logo.webp" alt="APU CLCS" loading="lazy" />
          </div>
        </div>

        <div className="footer-links-wrap">
          <div className="footer-col">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>
                    <span>{item.zh}</span>
                    <span className="en">{item.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <ul>
              <li className="footer-col-title">
                <span>学会小组</span> <span className="en">CLCS Team</span>
              </li>
              {TEAM_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>
                    <span>{item.zh}</span>
                    <span className="en">{item.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-social-row">
        <div className="footer-social-block">
          <div className="footer-social-title">
            关注我们<span className="en">Follow Us</span>
          </div>
          <div className="footer-social-icons">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.alt} href={s.href} target="_blank" rel="noreferrer">
                <img src={s.icon} alt={s.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-social-block">
          <div className="footer-social-title">
            联系我们<span className="en">Contact Us</span>
          </div>
          <div className="footer-social-icons">
            {CONTACT_LINKS.map((s) => (
              <a key={s.alt} href={s.href} target="_blank" rel="noreferrer">
                <img src={s.icon} alt={s.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-social-block footer-location-block">
          <div className="footer-social-title">
            地图导航<span className="en">Directions</span>
          </div>
          <div className="footer-social-icons">
            {MAP_LINKS.map((s) => (
              <a key={s.alt} href={s.href} target="_blank" rel="noreferrer">
                <img src={s.icon} alt={s.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>亚太科技大学华文学会</span>
        <span>© {year} APU Chinese Language &amp; Culture Society. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
