import { TeamEditable } from "../TeamPageParts";
import { TrainingPending } from "../TeamPageParts";
import MobileJoinUs from "./components/MobileJoinUs";
import MobileCarousel3D from "./components/MobileCarousel3D";
import MobileCarousel from './components/Mobile_Group_Carousel';
import MobileGallerySlider, {type MobileGalleryItem} from "./components/MobileGallerySlider";
import MobileCommitee from "./components/Mobile_Commitee";
import MobileSixTeamAboutUsSection from "./components/MobileSixTeamAboutUsSection";
import inkImg1 from "../../../../assets/img/team/ink_img1.png";
import inkImg2 from "../../../../assets/img/team/ink_img2.png";
import cocImageImg from "../../../../assets/img/team/coc_image.png";
import shufaImg from "../../../../assets/img/team/shufa.png";
import debateImg from "../../../../assets/img/team/debate.png";
import personImg from "../../../../assets/img/team/person.png";
import outer2Img from "../../../../assets/img/team/outer2.png";
import badge2Img from "../../../../assets/img/team/badge2.png";
import mobileMediaTeamAboutUsBg from "../../../../assets/img/background/team/mobileMediaTeamAboutUsBg.png";
import textFrameMediaImg from "../../../../assets/img/team/text_frame_media.png";
import mobileMediabg from "../../../../assets/img/background/team/mobile_mediabg.png";
import footerBg from "../../../../assets/img/background/team/footer_bg.webp";

const MobileMediaTeam = () => {
  const items = [
    {
      title: "Media Club Registration Form",
      link: "#",
    },
    {
      title: "Media Club Feedback Form",
      link: "#",
    },
  ];

    const slides = [
    {
      img: "https://images.pexels.com/photos/708440/pexels-photo-708440.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "舞台背后",
      desc: "排练、笑声与汗水，都是我们青春的证明。",
    },
    {
      img: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "舞动时刻",
      desc: "每一次表演，都是心与身体的释放。",
    },
    {
      img: "https://images.pexels.com/photos/445109/pexels-photo-445109.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "幕后故事",
      desc: "台下的准备，才有台上的光芒。",
    },
  ];

  const mediaItems: MobileGalleryItem[] = [
      {
        src: inkImg1,
        title: "我是活动名字",
        date: "2025年9月27日",
        description:
          "在过去的时光里，我们以绳为笔，以铃为墨，在一次次挥动中勾勒出力与美的轨迹。从紧张刺激的校内演出、热闹欢乐的交流表演，到各类舞台赛事与技艺培训，每一场演出，都是技巧的淬炼，也是团队默契的见证。 舞台之上，我们不仅练就本领，更凝聚热爱。 现在，就循着那一道道铃影残光，一同回顾属于扯铃队的高光时刻吧。",
      },
      {
        src: inkImg2,
        title: "书法体验课",
        date: "2025年4月20日",
        description: "从笔锋运力到结构章法，带领零基础同学入门练习。",
      },
      {
        src: inkImg1,
        title: "展览志工日",
        date: "2025年3月02日",
        description: "协助布展、导览与交流，近距离感受书艺魅力。",
      },
      {
        src: inkImg1,
        title: "工作坊花絮",
        date: "2024年12月10日",
        description: "大师示范调墨与运笔，同学们收获满满。",
      },
  
      { src: inkImg1, 
        title: "破防日记",
        date: "2024年12月10日", 
        description: "我很累，我要下班，睡觉啦啦啦啦啦啊啊啊啊啊啊啊啊！！！！！！！" },
    ];

  const images = [
    cocImageImg,
    shufaImg,
    debateImg,
  ];

  const mediaTeamCommitee = [
    [
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "组长",
        name: "丘俊杰",
      }
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
  ];

  const title = "媒体组理事会";
  const engTitle = "CLCS Media Team Committee";
  
  return (
    <>
      <TeamEditable slug="media" section="photos" zh="小组照片" en="Team photos"><MobileCarousel images={images} /></TeamEditable>

      <TeamEditable slug="media" section="about" zh="关于我们" en="About CLCS Media Team" description={"亚太科技大学华文学会媒体组以摄影、影片制作与视觉传播为核心，记录学会活动，提供创意交流与实践的平台。"} descriptionEn={"The media team documents society events through photography, filmmaking and visual communication."}><MobileSixTeamAboutUsSection title="关于我们" engTitle="About CLCS Media Team" description={"亚太科技大学华文学会媒体组以摄影、影片制作与视觉传播为核心，记录学会活动，提供创意交流与实践的平台。"} bgImageUrl={mobileMediaTeamAboutUsBg} gap="15%" /></TeamEditable>
      <TeamEditable slug="media" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <MobileGallerySlider
        heading="亮点与成就" pillText="Highlights & Achievements"
        items={mediaItems}
        badgeImage={textFrameMediaImg}
        backgroundImage={mobileMediabg} 
        headingBoxWidth="15rem" 
        activeWidthPct={70}
        inactiveWidthPct={10}
        minThumbPx={72}
      /></TeamEditable>

      <TeamEditable slug="media" section="committee" committeeRows={mediaTeamCommitee} zh="媒体组理事会" en="CLCS Media Team Committee"><div className="team-committee-section p-10 space-y-8">
        <p className="v14-team-source-note">旧版示例名单 · 正式理事资料待核实</p>
        {title && (
          <div className="flex items-center justify-center text-[2.5rem]">
            {title}
          </div>
        )}
        {engTitle && (
          <div className="flex items-center justify-center w-auto">
            <span
              className="text-[1rem] bg-[rgba(145,30,22,1)] p-[.5dvh_2.5dvw] rounded-[.5rem] text-[rgba(241,222,197,1)]"
              style={{ fontFamily: "Quicksand" }}
            >
              {engTitle}
            </span>
          </div>
        )}

        {mediaTeamCommitee.map((row, rowIndex) => (
          <div key={rowIndex} className="team-committee-row flex gap-10 items-center justify-center">
            {row.map((member, index) => (
              <MobileCommitee
                key={index}
                photoUrl={member.photoUrl}
                outerImageUrl={member.outerImageUrl}
                innerCircleColor={member.innerCircleColor}
                badgeImageUrl={member.badgeImageUrl}
                badgeText={member.badgeText}
                name={member.name}
              />
            ))}
          </div>
        ))}
      </div></TeamEditable>

      <TeamEditable slug="media" section="training" zh="训练资讯" en="Training Information"><TrainingPending /></TeamEditable>

      <TeamEditable slug="media" section="extra" zh="小组风采" en="Team features"><MobileCarousel3D
        carouselItems={slides}
        title="舞影拾光"
        engTitle="Behind the Scene"
        bg={footerBg}
      /></TeamEditable>

      <MobileJoinUs items={items} />
    </>
  );
};

export default MobileMediaTeam;
