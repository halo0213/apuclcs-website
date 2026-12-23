import { TeamEditable } from "../TeamPageParts";
import { TrainingPending } from "../TeamPageParts";
import type { inkPracticeProps } from "./components/MobileInkPractice";
import MobileInkNook from "./components/MobileInkNook";
import type {
  ytLinks as YtLink,
  CardData,
} from "./components/MobileInkNook";
import MobileGallerySlider, {type MobileGalleryItem} from "./components/MobileGallerySlider";
import MobileCarousel from './components/Mobile_Group_Carousel';
import MobileArtworkGallery, { type MobileArtworkItem } from "./components/MobileArtworkGallery";
import MobileCommitee from "./components/Mobile_Commitee";
import MobileSixTeamAboutUsSection from "./components/MobileSixTeamAboutUsSection";
import inkPractice1Img from "../../../../assets/img/team/ink_practice1.png";
import inkCardIcon1Img from "../../../../assets/img/team/ink_card_icon1.png";
import inkImg1 from "../../../../assets/img/team/ink_img1.png";
import inkImg2 from "../../../../assets/img/team/ink_img2.png";
import woImg from "../../../../assets/img/team/wo.jpg";
import yaoImg from "../../../../assets/img/team/yao.png";
import xiaImg from "../../../../assets/img/team/xia.png";
import banImg from "../../../../assets/img/team/ban.png";
import shuiImg from "../../../../assets/img/team/shui.png";
import jiaoImg from "../../../../assets/img/team/jiao.png";
import henImg from "../../../../assets/img/team/hen.png";
import leiImg from "../../../../assets/img/team/lei.png";
import personImg from "../../../../assets/img/team/person.png";
import outer2Img from "../../../../assets/img/team/outer2.png";
import badge2Img from "../../../../assets/img/team/badge2.png";
import cocImageImg from "../../../../assets/img/team/coc_image.png";
import shufaImg from "../../../../assets/img/team/shufa.png";
import debateImg from "../../../../assets/img/team/debate.png";
import mobileInkTeamAboutUsBg from "../../../../assets/img/background/team/mobileInkTeamAboutUsBg.png";
import textFrameInkImg from "../../../../assets/img/team/text_frame_ink.png";
import mobileInkbg from "../../../../assets/img/background/team/mobile_inkbg.png";
import artworkBg from "../../../../assets/img/background/team/artwork_bg.png";

const MobileCalligraphyTeam = () => {
  const inkPracticeProps: inkPracticeProps[] = [
    {
      img: inkPractice1Img,
      title: "永字八法范帖",
      desc: "书法入门第一步，掌握八种基本笔画，\n循序渐进，打好根基。",
      link: "",
    },
  ];

  const ytLinks: YtLink[] = [
    { ytCode: "Wftdco-ev8U", desc: "如果我放支持毛泽东，这个website会ban吗" },
  ];

  const cardData: CardData[] = [
    {
      id: 1,
      icon: inkCardIcon1Img,
      front: "草书是浪子，\n楷书是君子",
      back_title: "宣纸为什么\n特别贵？",
      back: "宣纸吸墨恰到好处，可久藏不黄，书画家首选。好的宣纸需数年制作。",
    },
  ];

  const inkItems: MobileGalleryItem[] = [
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

  const artworks: MobileArtworkItem[] = [
  { src: woImg, title: "赵成宇", date: "己巳年七月二十八日" },
  { src: yaoImg, title: "彭逸奇", date: "乙未年四月十八日" },
  { src: xiaImg, title: "余浩贤", date: "己巳年七月二十八日" },
  { src: banImg, title: "刘俊铭", date: "己巳年七月二十九日" },
  { src: shuiImg, title: "胡寒澄", date: "癸卯年" },
  { src: jiaoImg, title: "黄俊伟", date: "己巳年七月十八日" },
  { src: henImg, title: "黄俊伟", date: "己巳年七月十八日" },
  { src: leiImg, title: "黄俊伟", date: "己巳年七月十八日" },
];

  const inkTeamCommitee = [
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
  ];

  const images = [
    cocImageImg,
    shufaImg,
    debateImg,
  ];

  const title = "书法组理事会";
  const engTitle = "CLCS Calligraphy Team Committee";

  return (
    <>
      <TeamEditable slug="calligraphy" section="photos" zh="小组照片" en="Team photos"><MobileCarousel images={images} /></TeamEditable>

      <TeamEditable slug="calligraphy" section="about" zh="关于我们" en="About CLCS Calligraphy Team" description={"亚太科技大学华文学会书法组自创立以来，始终以“书友情深，笔墨同行”为理念，致力于推广华人书法文化，并为书法爱好者提供一个展现才华与自我成长的平台。"} descriptionEn={"The calligraphy team promotes Chinese calligraphy, creative expression and personal growth."}><MobileSixTeamAboutUsSection title="关于我们" engTitle="About CLCS Calligraphy Team" description={"亚太科技大学华文学会书法组自创立以来，始终以“书友情深，笔墨同行”为理念，致力于推广华人书法文化，并为书法爱好者提供一个展现才华与自我成长的平台。"} bgImageUrl={mobileInkTeamAboutUsBg} gap="15%" /></TeamEditable>
      <TeamEditable slug="calligraphy" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <MobileGallerySlider
        heading="亮点与成就" pillText="Highlights & Achievements"
        items={inkItems}
        badgeImage={textFrameInkImg}
        backgroundImage={mobileInkbg} 
        headingBoxWidth="15rem" 
        activeWidthPct={70}
        inactiveWidthPct={10}
        minThumbPx={72}
      /></TeamEditable>

      <TeamEditable slug="calligraphy" section="committee" committeeRows={inkTeamCommitee} zh="书法组理事会" en="CLCS Calligraphy Team Committee"><div className="team-committee-section p-10 space-y-8">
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

        {inkTeamCommitee.map((row, rowIndex) => (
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

      <TeamEditable slug="calligraphy" section="training" zh="训练资讯" en="Training Information"><TrainingPending /></TeamEditable>

      <TeamEditable slug="calligraphy" section="extra" zh="小组风采" en="Team features"><MobileInkNook
        inkPracticeProps={inkPracticeProps}
        ytLinks={ytLinks}
        cardData={cardData}
      /></TeamEditable>

      <MobileArtworkGallery
      heading="作品展览"
      pill="Artwork Gallery"
      backgroundImage={artworkBg}
      items={artworks}
      layout={[
        { col: 1, row: 3 }, // 我
        { col: 1, row: 2 }, // 要
        { col: 2, row: 2 }, // 下
        { col: 2, row: 2 }, // 班
        { col: 1, row: 2 }, // 睡
        { col: 1, row: 3 }, // 覺
        { col: 1, row: 2 }, // 很
        { col: 2, row: 2 }, // 累
      ]}
    />
    </>
  );
};

export default MobileCalligraphyTeam;
