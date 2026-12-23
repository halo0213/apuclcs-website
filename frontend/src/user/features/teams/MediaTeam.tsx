import { TeamEditable } from "./TeamPageParts";
import { TrainingPending } from "./TeamPageParts";
import TeamLayout from "./TeamLayout";
import MobileMediaTeam from "./mobile/MobileMediaTeam";
import GallerySlider, { type GalleryItem } from "./components/GallerySlider";
import Carousel from "./components/Carousel3D";
import GroupCarousel from "./components/Group_Carousel";
import JoinUs from "./components/JoinUs";
import Commitee from "./components/Commitee";
import SixTeamAboutUsSection from "./components/SixTeamAboutUsSection";
import inkImg1 from "../../../assets/img/team/ink_img1.png";
import inkImg2 from "../../../assets/img/team/ink_img2.png";
import personImg from "../../../assets/img/team/person.png";
import outer2Img from "../../../assets/img/team/outer2.png";
import badge2Img from "../../../assets/img/team/badge2.png";
import mediaTeamAboutUsBg from "../../../assets/img/background/team/mediaTeamAboutUsBg.png";
import mediaBg from "../../../assets/img/background/team/media_bg.png";
import textFrameMediaImg from "../../../assets/img/team/text_frame_media.png";
import footerBg from "../../../assets/img/background/team/footer_bg.webp";

const MediaTeamDesktop = () => {

  const mediaItems: GalleryItem[] = [
    {
      src: inkImg1,
      title: "我是活动名字",
      date: "2025年9月27日",
      description: `在过去的日子里，我们挥毫泼墨，记录下一个又一个温暖的瞬间。从节庆挥春、书法展览，到茶香满溢的书缘茶聚，每一场活动，都是对传统文化的致敬，也是成员们心灵交流的写照。透过笔墨，我们不仅书写文字，更书写回忆。
      现在，就跟随这一道墨痕，一起重温属于书法小组的点点滴滴吧。`,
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
    {
      src: inkImg1,
      title: "破防日记",
      date: "2024年12月10日",
      description:
        "我很累，我要下班，睡觉啦啦啦啦啦啊啊啊啊啊啊啊啊！！！！！！！",
    },
  ];

  const slides = [
    {
      img: "https://images.pexels.com/photos/708440/pexels-photo-708440.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇哇",
    },
    {
      img: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 2 description here...",
    },
    {
      img: "https://images.pexels.com/photos/445109/pexels-photo-445109.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 3 description here...",
    },
    {
      img: "https://images.pexels.com/photos/8422523/pexels-photo-8422523.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 4 description here...",
    },
    {
      img: "https://images.pexels.com/photos/8422523/pexels-photo-8422523.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 4 description here...",
    },
    {
      img: "https://images.pexels.com/photos/8422523/pexels-photo-8422523.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 4 description here...",
    },
  ];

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
      <TeamEditable slug="media" section="photos" zh="小组照片" en="Team photos"><GroupCarousel items={slides} /></TeamEditable>

      <TeamEditable slug="media" section="about" zh="关于我们" en="About CLCS Media Team" description={"亚太科技大学华文学会媒体组以摄影、影片制作与视觉传播为核心，记录学会活动，提供创意交流与实践的平台。"} descriptionEn={"The media team documents society events through photography, filmmaking and visual communication."}><SixTeamAboutUsSection alignment="left" title="关于我们" engTitle="About CLCS Media Team" description={"亚太科技大学华文学会媒体组以摄影、影片制作与视觉传播为核心，记录学会活动，提供创意交流与实践的平台。"} bgImageUrl={mediaTeamAboutUsBg} /></TeamEditable>
      <TeamEditable slug="media" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <GallerySlider
        heading="亮点与成就" items={mediaItems}
        backgroundImage={mediaBg}
        backgroundOpacity={0.25}
        badgeImage={textFrameMediaImg}
        sectionHeight="min-h-[1200px]"
        detailsMaxWidth="max-w-[980px]"
        gapAfterGallery="mt-16 md:mt-20"
      /></TeamEditable>

      <TeamEditable slug="media" section="committee" committeeRows={mediaTeamCommitee} zh="媒体组理事会" en="CLCS Media Team Committee"><div
        className="team-committee-section p-10 space-y-8 bg-no-repeat bg-center bg-cover"
        // style={{ backgroundImage: `url(${bg})` }}
      >
        <p className="v14-team-source-note">旧版示例名单 · 正式理事资料待核实</p>
        {title && (
          <div className="flex items-center justify-center text-[4.5rem]">
            {title}
          </div>
        )}
        {engTitle && (
          <div className="flex items-center justify-center w-auto">
            <span
              className="text-[1.5rem] bg-[rgba(145,30,22,1)] p-[.5dvh_2.5dvw] rounded-[.5rem] text-[rgba(241,222,197,1)]"
              style={{ fontFamily: "Quicksand" }}
            >
              {engTitle}
            </span>
          </div>
        )}
        {mediaTeamCommitee.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="team-committee-row flex gap-20 items-center justify-center"
          >
            {row.map((member, index) => (
              <Commitee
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

      <TeamEditable slug="media" section="extra" zh="小组风采" en="Team features"><Carousel
        carouselItems={slides}
        title="辩影拾光"
        engTitle="Behind the Scene"
        bg={footerBg}
      /></TeamEditable>

      <JoinUs items={items} />
    </>
  );
};

const MediaTeam = () => <TeamLayout slug="media" desktop={MediaTeamDesktop} mobile={MobileMediaTeam} />;

export default MediaTeam;
