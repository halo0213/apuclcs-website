import { TeamEditable } from "./TeamPageParts";
import { TrainingPending } from "./TeamPageParts";
import TeamLayout from "./TeamLayout";
import MobileDebateTeam from "./mobile/MobileDebateTeam";
import GallerySlider, { type GalleryItem } from "./components/GallerySlider";
import VideoCarousel from "./components/VideoCarousel";
import GroupCarousel from "./components/Group_Carousel";
import Commitee from "./components/Commitee";
import SixTeamAboutUsSection from "./components/SixTeamAboutUsSection";
import cocImageImg from "../../../assets/img/team/coc_image.png";
import shufaImg from "../../../assets/img/team/shufa.png";
import debateImg from "../../../assets/img/team/debate.png";
import debateImg1 from "../../../assets/img/team/debate_img1.png";
import debateImg2 from "../../../assets/img/team/debate_img2.png";
import personImg from "../../../assets/img/team/person.png";
import outerImg from "../../../assets/img/team/outer.png";
import badgeImg from "../../../assets/img/team/badge.png";
import debateTeamAboutUsBg from "../../../assets/img/background/team/debateTeamAboutUsBg.png";
import debateBg from "../../../assets/img/background/team/debate_bg.png";
import textFrameDebateImg from "../../../assets/img/team/text_frame_debate.png";
import debateTeamVideoCarouselBg from "../../../assets/img/background/team/debateTeam_video_carousel_bg.png";

const slides = [
  {
    id: "SwgQV99HbiM",
    title: "APU CLCS CNY 2025",
  },
  {
    id: "DJOf0XtVpkI",
    title: "Another Video",
  },
  {
    id: "x7uLutVRBfI",
    title: "Another Video",
  },
  {
    id: "SfPkl7lol7g",
    title: "Another Video",
  },
  {
    id: "W9Fq1HC_5hg",
    title: "Another Video",
  },
];

const DebateTeamDesktop = () => {

  const carouselItems = [
    { img: cocImageImg, title: "Cultural Event", desc: "精彩活动回顾" },
    { img: shufaImg, title: "书法组风采", desc: "挥毫泼墨，记录每一个瞬间" },
    { img: debateImg, title: "辩论组瞬间", desc: "智慧与激情的碰撞" },
  ];
  
  const debateItems: GalleryItem[] = [
    {
      src: debateImg1,
      title: "我是活动名字",
      date: "2025年9月27日",
      description: `在过去的日子里，我们挥毫泼墨，记录下一个又一个温暖的瞬间。从节庆挥春、书法展览，到茶香满溢的书缘茶聚，每一场活动，都是对传统文化的致敬，也是成员们心灵交流的写照。透过笔墨，我们不仅书写文字，更书写回忆。
      现在，就跟随这一道墨痕，一起重温属于书法小组的点点滴滴吧。`,
    },
    { src: debateImg2, title: "书法体验课", date: "2025年4月20日", description: "从笔锋运力到结构章法，带领零基础同学入门练习。" },
    { src: debateImg2, title: "展览志工日", date: "2025年3月02日", description: "协助布展、导览与交流，近距离感受书艺魅力。" },
    { src: debateImg2, title: "工作坊花絮", date: "2024年12月10日", description: "大师示范调墨与运笔，同学们收获满满。" },
    { src: debateImg2, title: "破防日记", date: "2024年12月10日", description: "我很累，我要下班，睡觉啦啦啦啦啦啊啊啊啊啊啊啊啊！！！！！！！" },
  ];

  const debateTeamCommitee = [
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#405266",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
  ];

  const title = "辩论组理事会";
  const engTitle = "CLCS Debate Team Committee";

  return (
    <>
      <TeamEditable slug="debate" section="photos" zh="小组照片" en="Team photos"><GroupCarousel items={carouselItems} /></TeamEditable>

      <TeamEditable slug="debate" section="about" zh="关于我们" en="About CLCS Debate Team" description={"亚太科技大学华文学会辩论组自创立以来，始终以“辩路生光”为理念，致力于推广华人辩论文化，并为辩论爱好者提供一个展现才华与自我成长的平台。"} descriptionEn={"The debate team promotes Chinese-language debating and provides a platform for personal growth and expression."}><SixTeamAboutUsSection alignment="left" title="关于我们" engTitle="About CLCS Debate Team" description={"亚太科技大学华文学会辩论组自创立以来，始终以“辩路生光”为理念，致力于推广华人辩论文化，并为辩论爱好者提供一个展现才华与自我成长的平台。"} bgImageUrl={debateTeamAboutUsBg} /></TeamEditable>
      <TeamEditable slug="debate" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <GallerySlider
        heading="亮点与成就" items={debateItems}
        backgroundImage={debateBg}
        backgroundOpacity={0.25}
        badgeImage={textFrameDebateImg}
        sectionHeight="min-h-[1200px]"
        detailsMaxWidth="max-w-[980px]"
        gapAfterGallery="mt-16 md:mt-20"
      /></TeamEditable>

      <TeamEditable slug="debate" section="committee" committeeRows={debateTeamCommitee} zh="辩论组理事会" en="CLCS Debate Team Committee"><div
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
        {debateTeamCommitee.map((row, rowIndex) => (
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

      <TeamEditable slug="debate" section="training" zh="训练资讯" en="Training Information"><TrainingPending /></TeamEditable>

      <TeamEditable slug="debate" section="extra" zh="小组风采" en="Team features"><VideoCarousel slides={slides} bgUrl={debateTeamVideoCarouselBg} /></TeamEditable>
    </>
  );
};

const DebateTeam = () => <TeamLayout slug="debate" desktop={DebateTeamDesktop} mobile={MobileDebateTeam} />;

export default DebateTeam;