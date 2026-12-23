import { TeamEditable } from "../TeamPageParts";
import { TrainingPending } from "../TeamPageParts";
import MobileGallerySlider, {type MobileGalleryItem} from "./components/MobileGallerySlider";
import MobileCarousel from './components/Mobile_Group_Carousel';
import MobileCommitee from "./components/Mobile_Commitee";
import MobileSixTeamAboutUsSection from "./components/MobileSixTeamAboutUsSection";
import orchestraImg1 from "../../../../assets/img/team/orchestra_img1.png";
import orchestraImg2 from "../../../../assets/img/team/orchestra_img2.jpg";
import orchestraImg3 from "../../../../assets/img/team/orchestra_img3.jpg";
import orchestraImg4 from "../../../../assets/img/team/orchestra_img4.jpg";
import orchestraImg5 from "../../../../assets/img/team/orchestra_img5.jpg";
import cocImageImg from "../../../../assets/img/team/coc_image.png";
import shufaImg from "../../../../assets/img/team/shufa.png";
import debateImg from "../../../../assets/img/team/debate.png";
import personImg from "../../../../assets/img/team/person.png";
import outerImg from "../../../../assets/img/team/outer.png";
import badgeImg from "../../../../assets/img/team/badge.png";
import mobileOrchestraTeamAboutUsBg from "../../../../assets/img/background/team/mobileOrchestraTeamAboutUsBg.png";
import textFrameOrchestraImg from "../../../../assets/img/team/text_frame_orchestra.png";
import mobileOrchestrabg from "../../../../assets/img/background/team/mobile_orchestrabg.png";

const orchestraItems: MobileGalleryItem[] = [
    {
      src: orchestraImg1,
      title: "我是活动名字",
      date: "2025年9月27日",
      description: `在过去的日子里，我们挥毫泼墨，记录下一个又一个温暖的瞬间。从节庆挥春、书法展览，到茶香满溢的书缘茶聚，每一场活动，都是对传统文化的致敬，也是成员们心灵交流的写照。透过笔墨，我们不仅书写文字，更书写回忆。
      现在，就跟随这一道墨痕，一起重温属于书法小组的点点滴滴吧。`,
    },
    { src: orchestraImg2, title: "书法体验课", date: "2025年4月20日", description: "从笔锋运力到结构章法，带领零基础同学入门练习。" },
    { src: orchestraImg3, title: "展览志工日", date: "2025年3月02日", description: "协助布展、导览与交流，近距离感受书艺魅力。" },
    { src: orchestraImg4, title: "工作坊花絮", date: "2024年12月10日", description: "大师示范调墨与运笔，同学们收获满满。" },
    { src: orchestraImg5, title: "破防日记", date: "2024年12月10日", description: "我很累，我要下班，睡觉啦啦啦啦啦啊啊啊啊啊啊啊啊！！！！！！！" },
  ]

const images = [
    cocImageImg,
    shufaImg,
    debateImg,
  ];

const MobileOrchestraTeam = () => {

  const orchestraTeamCommitee = [
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "组长",
        name: "丘俊杰",
      }
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
    [
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
      {
        photoUrl: personImg,
        outerImageUrl: outerImg,
        innerCircleColor: "#74551B",
        badgeImageUrl: badgeImg,
        badgeText: "成员",
        name: "丘俊杰",
      },
    ],
  ];

  const title = "华乐组理事会";
  const engTitle = "CLCS Orchestra Team Committee";

  return (
    <>
      <TeamEditable slug="orchestra" section="photos" zh="小组照片" en="Team photos"><MobileCarousel images={images} /></TeamEditable>

      <TeamEditable slug="orchestra" section="about" zh="关于我们" en="About CLCS Orchestra Team" description={"亚太科技大学华文学会华乐组以中华传统音乐为核心，通过乐器学习、合奏与舞台实践，提供音乐爱好者交流和共同成长的平台。"} descriptionEn={"The orchestra team promotes traditional Chinese music through instrumental learning, ensemble practice and performances."}><MobileSixTeamAboutUsSection title="关于我们" engTitle="About CLCS Orchestra Team" description={"亚太科技大学华文学会华乐组以中华传统音乐为核心，通过乐器学习、合奏与舞台实践，提供音乐爱好者交流和共同成长的平台。"} bgImageUrl={mobileOrchestraTeamAboutUsBg} gap="15%" /></TeamEditable>
      <TeamEditable slug="orchestra" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <MobileGallerySlider
        heading="亮点与成就" pillText="Highlights & Achievements"
        items={orchestraItems}
        badgeImage={textFrameOrchestraImg}
        backgroundImage={mobileOrchestrabg} 
        headingBoxWidth="15rem" 
        activeWidthPct={70}
        inactiveWidthPct={10}
        minThumbPx={72}
      /></TeamEditable>

      <TeamEditable slug="orchestra" section="committee" committeeRows={orchestraTeamCommitee} zh="华乐组理事会" en="CLCS Orchestra Team Committee"><div className="team-committee-section p-10 space-y-8">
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

        {orchestraTeamCommitee.map((row, rowIndex) => (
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

      <TeamEditable slug="orchestra" section="training" zh="训练资讯" en="Training Information"><TrainingPending /></TeamEditable>
    </>
  );
};

export default MobileOrchestraTeam;