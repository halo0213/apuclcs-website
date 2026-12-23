import { TeamEditable } from "./TeamPageParts";
import { TrainingPending } from "./TeamPageParts";
import TeamLayout from "./TeamLayout";
import MobileDiaboloTeam from "./mobile/MobileDiaboloTeam";
import GallerySlider, { type GalleryItem } from "./components/GallerySlider";
import Carousel from "./components/Carousel3D";
import GroupCarousel from "./components/Group_Carousel";
import Commitee from "./components/Commitee";
import SixTeamAboutUsSection from "./components/SixTeamAboutUsSection";
import cocImageImg from "../../../assets/img/team/coc_image.png";
import shufaImg from "../../../assets/img/team/shufa.png";
import debateImg from "../../../assets/img/team/debate.png";
import diaboloImg1 from "../../../assets/img/team/diabolo_img1.png";
import diaboloImg2 from "../../../assets/img/team/diabolo_img2.jpg";
import diaboloImg3 from "../../../assets/img/team/diabolo_img3.jpg";
import diaboloImg4 from "../../../assets/img/team/diabolo_img4.jpg";
import diaboloImg5 from "../../../assets/img/team/diabolo_img5.png";
import personImg from "../../../assets/img/team/person.png";
import outer2Img from "../../../assets/img/team/outer2.png";
import badge2Img from "../../../assets/img/team/badge2.png";
import diaboloTeamAboutUsBg from "../../../assets/img/background/team/diaboloTeamAboutUsBg.png";
import diaboloBg from "../../../assets/img/background/team/diabolo_bg.png";
import textFrameDiaboloImg from "../../../assets/img/team/text_frame_diabolo.png";
import footerBg from "../../../assets/img/background/team/footer_bg.webp";

const DiaboloTeamDesktop = () => {

  const carouselItems = [
    { img: cocImageImg, title: "Cultural Event", desc: "精彩活动回顾" },
    { img: shufaImg, title: "书法组风采", desc: "挥毫泼墨，记录每一个瞬间" },
    { img: debateImg, title: "辩论组瞬间", desc: "智慧与激情的碰撞" },
  ];


  const inkItems: GalleryItem[] = [
    {
      src: diaboloImg1,
      title: "我是活动名字",
      date: "2025年9月27日",
      description: `在过去的日子里，我们挥毫泼墨，记录下一个又一个温暖的瞬间。从节庆挥春、书法展览，到茶香满溢的书缘茶聚，每一场活动，都是对传统文化的致敬，也是成员们心灵交流的写照。透过笔墨，我们不仅书写文字，更书写回忆。
      现在，就跟随这一道墨痕，一起重温属于书法小组的点点滴滴吧。`,
    },
    { src: diaboloImg2, title: "书法体验课", date: "2025年4月20日", description: "从笔锋运力到结构章法，带领零基础同学入门练习。" },
    { src: diaboloImg3, title: "展览志工日", date: "2025年3月02日", description: "协助布展、导览与交流，近距离感受书艺魅力。" },
    { src: diaboloImg4, title: "工作坊花絮", date: "2024年12月10日", description: "大师示范调墨与运笔，同学们收获满满。" },
    { src: diaboloImg5, title: "破防日记", date: "2024年12月10日", description: "我很累，我要下班，睡觉啦啦啦啦啦啊啊啊啊啊啊啊啊！！！！！！！" },
  ];

  const slides = [
    {
      img: "https://images.pexels.com/photos/708440/pexels-photo-708440.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 1 description...",
    },
    {
      img: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 2 description...",
    },
    {
      img: "https://images.pexels.com/photos/445109/pexels-photo-445109.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=450",
      title: "Lorem ipsum dolor",
      desc: "Slide 3 description...",
    },
  ];

  // Banner 数据

    const diaboloTeamCommitee = [
    [
      {
        photoUrl: personImg,
        outerImageUrl: outer2Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "组长",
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

  const title = "扯铃组理事会";
  const engTitle = "CLCS Diabolo Team Committee";


  return (
    <>
      <TeamEditable slug="diabolo" section="photos" zh="小组照片" en="Team photos"><GroupCarousel items={carouselItems} /></TeamEditable>

      <TeamEditable slug="diabolo" section="about" zh="关于我们" en="About CLCS Diabolo Team" description={"亚太科技大学华文学会扯铃组以扯铃技巧、团队练习与舞台表演为核心，推广传统民间艺术。"} descriptionEn={"The diabolo team promotes traditional folk arts through skills training, team practice and performances."}><SixTeamAboutUsSection alignment="left" title="关于我们" engTitle="About CLCS Diabolo Team" description={"亚太科技大学华文学会扯铃组以扯铃技巧、团队练习与舞台表演为核心，推广传统民间艺术。"} bgImageUrl={diaboloTeamAboutUsBg} /></TeamEditable>
      <TeamEditable slug="diabolo" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <GallerySlider
        heading="亮点与成就" items={inkItems}
        backgroundImage={diaboloBg}
        backgroundOpacity={0.25}
        badgeImage={textFrameDiaboloImg}
        sectionHeight="min-h-[1200px]"
        detailsMaxWidth="max-w-[980px]"
        gapAfterGallery="mt-16 md:mt-20"
      /></TeamEditable>

      <TeamEditable slug="diabolo" section="committee" committeeRows={diaboloTeamCommitee} zh="扯铃组理事会" en="CLCS Diabolo Team Committee"><div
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
        {diaboloTeamCommitee.map((row, rowIndex) => (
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

      <TeamEditable slug="diabolo" section="training" zh="训练资讯" en="Training Information"><TrainingPending /></TeamEditable>

      <TeamEditable slug="diabolo" section="extra" zh="小组风采" en="Team features"><Carousel carouselItems={slides} title="辩影拾光" engTitle="Behind the Scene" bg={footerBg} /></TeamEditable>
    </>
  );
};

const DiaboloTeam = () => <TeamLayout slug="diabolo" desktop={DiaboloTeamDesktop} mobile={MobileDiaboloTeam} />;

export default DiaboloTeam;
