import { EditableRegion } from "../../cms/EditorUI";
import { blankBlock } from "../../cms/types";
import "./teams/responsive-sizing.css";
import { useEffect } from "react";
import AdvisorSection from "./about/AdvisorSection";
import AboutHero from "./about/AboutHero";
import AddressSection from "./about/AddressSection";
import FollowUs from "./about/FollowUs";
import RegistrationSection from "./register/RegistrationSection";
import { type CommitteeMember } from "../../pages/admin/BOD/committeestore";
import CommitteeRoster from "./teams/CommitteeRoster";

const mission = {
  description:
    "华文学会致力于传承和弘扬中华文化，培养学生对华文的兴趣与热爱。我们通过举办各类文化、语言与艺术活动，提升会员的语言能力与文化素养，促进校园内的多元文化交流，成为文化传承的重要桥梁。",
};

const advisor = {
  title: "我们的学会顾问",
  name: "苏磊明",
  nameShort: "磊明",
  position: "华文学会总顾问",
  speach1: "文化的传承，不在于它的古老，",
  speach2: "而在于它如何创新与发展，让文化之树长青。",
  school: "亚太科技大学",
  img: "/Advisor.webp",
};

// Facebook / YouTube always show each account's newest post. Instagram's newest
// post comes from the backend (needs INSTAGRAM_ACCESS_TOKEN); igFallbackCode is
// shown until then. LinkedIn has no public "latest post" embed, so its post
// URN still has to be swapped by hand.
const followUs = {
  igFallbackCode: "DJYN9UyTp-J",
  fbPage: "https://www.facebook.com/apuclcs",
  ytChannelId: "UCUyHUbdq3RTQO2vW5gvsLpA",
  liLink: "https://www.linkedin.com/embed/feed/update/urn:li:share:7353260550794952704?collapsed=1",
  forumLink: "https://linktr.ee/apuclcs",
};

const known: CommitteeMember[] = [
  {id:"president",nameZh:"黄蓉萱",nameEn:"",position:"主席",group:"决策层"},
  {id:"vice1",nameZh:"黄荟恩",nameEn:"",position:"副主席",group:"决策层"},
  {id:"vice2",nameZh:"苏文毅",nameEn:"",position:"副主席",group:"决策层"},
  {id:"secretary",nameZh:"叶千惠",nameEn:"",position:"秘书",group:"决策层"},
];
const AboutPage = () => {
  const committeeSeeds = known.map(member=>({name:member.nameZh,nameEn:member.nameEn,badgeText:member.position,group:member.group}));

  useEffect(() => {
    document.documentElement.classList.add("about-snap");
    return () => document.documentElement.classList.remove("about-snap");
  }, []);

  return (
    <div className="clcs-restored-about">
      <EditableRegion region="about:mission" zh="关于学会" en="About the Society" initial={[{...blankBlock(),id:"mission",text:mission.description,textEn:"The society promotes Chinese language and culture through cultural, language and arts activities, fostering multicultural exchange on campus."}]}><div className="snap-section clcs-legacy-hero">
        <AboutHero description={mission.description} />
      </div></EditableRegion>

      <div className="snap-section clcs-advisor-section" id="advisor">
        <AdvisorSection
        img={advisor.img}
        introText={advisor.title}
        name={advisor.name}
        speach1={advisor.speach1}
        speach2={advisor.speach2}
        school={advisor.school}
        position={advisor.position}
        name2={advisor.nameShort}
        />
      </div>

      <div className="snap-tall" id="committee"><CommitteeRoster region="about:committee" zh="理事会" en="Committee" seeds={committeeSeeds}/></div>

      <section className="clcs-about-information"><div className="clcs-page"><p className="clcs-eyebrow">SOCIETY INFORMATION</p><h2>华文学会资讯</h2><p>CLCS Information</p></div></section>
      <div className="snap-section clcs-legacy-social">
        <FollowUs
        igFallbackCode={followUs.igFallbackCode}
        fbPage={followUs.fbPage}
        ytChannelId={followUs.ytChannelId}
        liLink={followUs.liLink}
        forumLink={followUs.forumLink}
        />
      </div>

      <EditableRegion region="about:registration" zh="加入我们" en="Join Us"><div className="snap-section">
        <RegistrationSection />
      </div></EditableRegion>

      <div className="snap-section">
        <AddressSection />
      </div>
    </div>
  );
};

export default AboutPage;
