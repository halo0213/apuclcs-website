import { TeamEditable } from "./TeamPageParts";
import TeamLayout from "./TeamLayout";
import MobileDanceTeam from "./mobile/MobileDanceTeam";
import GallerySlider, { type GalleryItem } from "./components/GallerySlider";
import Carousel from "./components/Carousel3D";
import TrainingCards from "./components/TrainingCards";
import GroupCarousel from "./components/Group_Carousel";
import Commitee from "./components/Commitee";
import SixTeamAboutUsSection from "./components/SixTeamAboutUsSection";
import SixTeamEventTrailer from "./components/SixTeamEventTrailer";
import danceImg1 from "../../../assets/img/team/dance_img1.jpg";
import danceImg2 from "../../../assets/img/team/dance_img2.jpg";
import danceImg3 from "../../../assets/img/team/dance_img3.jpg";
import activity1Img from "../../../assets/img/team/activity_1.webp";
import person1Img from "../../../assets/img/team/person1.png";
import outer3Img from "../../../assets/img/team/outer3.png";
import badge2Img from "../../../assets/img/team/badge2.png";
import person2Img from "../../../assets/img/team/person2.png";
import person3Img from "../../../assets/img/team/person3.png";
import person4Img from "../../../assets/img/team/person4.png";
import person5Img from "../../../assets/img/team/person5.png";
import person6Img from "../../../assets/img/team/person6.png";
import person7Img from "../../../assets/img/team/person7.png";
import danceTeamAboutUsBg from "../../../assets/img/background/team/danceTeamAboutUsBg.png";
import danceTeamEventTrailerBg from "../../../assets/img/background/team/danceTeamEventTrailerBg.png";
import inkTeamEventTrailerInnerBg from "../../../assets/img/background/team/inkTeamEventTrailerInnerBg.png";
import danceTeamBg from "../../../assets/img/background/team/danceTeam_bg.png";
import textFrameDanceImg from "../../../assets/img/team/text_frame_dance.png";
import trainingCardBg from "../../../assets/img/background/team/training_card_bg.png";
import footerBg from "../../../assets/img/background/team/footer_bg.webp";

const DanceTeamDesktop = () => {

  const danceItems: GalleryItem[] = [
    {

      src: danceImg1,
      title: "舞动青春",
      date: "2025年6月15日",
      description:
        "在音乐与舞步中，我们展现了属于舞蹈组的青春与活力。舞台上的光影，每一步都记录着汗水与欢笑。",
    },
    {
      src: danceImg2,
      title: "排练日常",
      date: "2025年5月20日",
      description: "从基础训练到舞台表演，每一次排练都是突破与成长。",
    },
    {
      src: danceImg3,
      title: "校园表演",
      date: "2025年4月10日",
      description: "在观众的掌声与喝彩中，我们尽情释放舞台能量。",
    },
  ];

  // 轮播图内容（可共用给 GroupCarousel）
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

  const evenTrailerSlides = [
      {
        id: 1,
        title: '你好',
        description: 'This is the first slide of the carousel',
        bgImg: activity1Img
      },
      {
        id: 2,
        title: 'Second Slide',
        description: 'This is the second slide with different content',
        bgImg: activity1Img
      },
      {
        id: 3,
        title: 'Third Slide',
        description: 'This is the third slide showcasing more features',
        bgImg: activity1Img
      },
      {
        id: 4,
        title: 'Fourth Slide',
        description: 'This is the final slide of the carousel',
        bgImg: activity1Img
      }
    ];

  const danceTeamCommitee = [
    [
      {
        photoUrl: person1Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "组长",
        name: "蓝子恒",
      }
    ],
    [
      {
        photoUrl: person2Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "副组长",
        name: "林家聿",
      },
      {
        photoUrl: person3Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "副组长",
        name: "黄宝妮",
      },
      {
        photoUrl: person4Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "秘书",
        name: "元伟楦",
      },
    ],
    [
      {
        photoUrl: person5Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "媒体",
        name: "陈妮妮",
      },
      {
        photoUrl: person6Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "媒体",
        name: "彭斯文",
      },
      {
        photoUrl: person7Img,
        outerImageUrl: outer3Img,
        innerCircleColor: "",
        badgeImageUrl: badge2Img,
        badgeText: "文宣",
        name: "蔡昕妤",
      },
    ],
  ];

  const title = "舞蹈组理事会";
  const engTitle = "CLCS Dance Team Committee";
  const desc = "他们是舞台背后的策划者，也是带你跳起来的人";

  return (
    <>
      <TeamEditable slug="dance" section="photos" zh="小组照片" en="Team photos"><GroupCarousel items={slides} /></TeamEditable>

      <TeamEditable slug="dance" section="about" zh="关于我们" en="About CLCS Dance Team" description={"亚太科技大学华文学会舞蹈组「舞非凡」自创立以来，始终以“舞动青春，舞出自我”为理念，致力于推广华人舞蹈文化，并为舞蹈爱好者提供一个展现才华与自我成长的平台。"} descriptionEn={"Founded to celebrate Chinese dance, the dance team provides a platform for creative expression and growth."}><SixTeamAboutUsSection alignment="right" title="关于我们" engTitle="About CLCS Dance Team" description={"亚太科技大学华文学会舞蹈组「舞非凡」自创立以来，始终以“舞动青春，舞出自我”为理念，致力于推广华人舞蹈文化，并为舞蹈爱好者提供一个展现才华与自我成长的平台。"} bgImageUrl={danceTeamAboutUsBg} /></TeamEditable>
      <TeamEditable slug="dance" section="highlights" zh="亮点与成就" en="Highlights & Achievements">

      <GallerySlider
        heading="亮点与成就" backgroundImage={danceTeamBg}
        items={danceItems}
        backgroundOpacity={0.25}
        badgeImage={textFrameDanceImg}
        sectionHeight="min-h-[1200px]"
        detailsMaxWidth="max-w-[980px]"
        gapAfterGallery="mt-16 md:mt-20"
      /></TeamEditable>

      <TeamEditable slug="dance" section="committee" committeeRows={danceTeamCommitee} zh="舞蹈组理事会" en="CLCS Dance Team Committee"><div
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
        {desc && (
          <div className="flex items-center justify-center text-[1.5rem] font-wenkai">
            {desc}
          </div>
        )}
        {danceTeamCommitee.map((row, rowIndex) => (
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

      <TeamEditable slug="dance" section="training" zh="训练资讯" en="Training Information"><TrainingCards
        cardBg={trainingCardBg}
        bgUrl={danceTeamBg}
        location="亚太科技大学 待定"
        time="每逢 星期三 6:30PM – 8:30PM"
        hiring="APU 在籍学生（无需经验！）"
        remark="*如有演出或大型活动，可能会安排额外排练时间，届时将另行通知。"
        contents={[
          "传统 + 现代的完美融合",
          "有舞蹈、有表演、有温暖的团队",
          "零基础也欢迎！我们带你一起跳！",
        ]}
        advertise={`不只是跳舞，我们一起创作、一起疯、一起发光💥\n加入我们，站上属于你的C位舞台！`}
        fees={["RM 65 / 月", "或 RM 180 / 三个月（更优惠）"]}
        desc="为配合教学安排及训练品质，「舞非凡」将收取以下训练费用："
        link=""
      /></TeamEditable>

      <TeamEditable slug="dance" section="upcoming" zh="活动预告" en="Upcoming Events"><SixTeamEventTrailer title="活动预告" engTitle="Upcoming Event" bgImageUrl={danceTeamEventTrailerBg} slides={evenTrailerSlides} contextTitle="走出书法 The Mips Team " contextDescription={"活动亮点： \n - 众多顶级钢笔品牌🖌️ \n - 3位著名的 笔尖大师 （来自日本🇯🇵，菲律宾🇵🇭和新加坡🇸🇬）"} innerBgImageUrl={inkTeamEventTrailerInnerBg}/></TeamEditable>

      <TeamEditable slug="dance" section="extra" zh="小组风采" en="Team features"><Carousel
        carouselItems={slides}
        title="舞影拾光"
        engTitle="Behind the Scene"
        bg={footerBg}
      /></TeamEditable>
    </>
  );
};

const DanceTeam = () => <TeamLayout slug="dance" desktop={DanceTeamDesktop} mobile={MobileDanceTeam} />;

export default DanceTeam;
