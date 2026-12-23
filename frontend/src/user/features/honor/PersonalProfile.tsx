import "./verticalText.css";

type ClubName =
  | "media"
  | "diabolo"
  | "calligraphy"
  | "dance"
  | "debate"
  | "orchestra";

type PersonalProfileProps = {
  registerDate: string;
  joinDays: number;
  chineseName: string;
  englishName: string;
  tpNumber: string;
  clubs: ClubName[];
};

const clubLogos: Record<ClubName, { light: string; dark: string; alt: string }> = {
  media: { light: "/logo/team/media_logo_light.png", dark: "/logo/team/media_logo_b.png", alt: "Media" },
  diabolo: { light: "/logo/team/diabolo_logo_light.png", dark: "/logo/team/diabolo_logo_b.png", alt: "Diabolo" },
  calligraphy: { light: "/logo/team/calligraphy_logo_light.png", dark: "/logo/team/calligraphy_logo_b.png", alt: "Calligraphy" },
  dance: { light: "/logo/team/dance_logo_light.png", dark: "/logo/team/dance_logo_b.png", alt: "Dance" },
  debate: { light: "/logo/team/debate_logo_light.png", dark: "/logo/team/debate_logo_b.png", alt: "Debate" },
  orchestra: { light: "/logo/team/orchestra_logo_light.png", dark: "/logo/team/orchestra_logo_b.png", alt: "Orchestra" },
};

// The new scroll has two horizontal rollers, above and below the parchment.
const SCROLL_RATIO = 1536 / 1024;

const DIGIT_TO_CHINESE: Record<string, string> = {
  "0": "〇", "1": "一", "2": "二", "3": "三", "4": "四",
  "5": "五", "6": "六", "7": "七", "8": "八", "9": "九",
};

const PersonalProfile = ({ registerDate, joinDays, chineseName, englishName, tpNumber, clubs }: PersonalProfileProps) => {
  const year = new Date(registerDate).getFullYear();
  const yearChinese = String(year).split("").map((d) => DIGIT_TO_CHINESE[d]).join("");

  return (
    // Shares its screen with the 会员荣誉榜 banner, so everything here is
    // sized off the viewport height (vh clamps) rather than fixed sizes, and
    // the scroll takes whatever height is left under the title (min-h-0),
    // so the whole profile always fits instead of running off the bottom.
    <section className="relative w-full h-full bg-[url('/personal_profile_bg.png')] bg-no-repeat bg-center bg-cover grid grid-rows-[auto_minmax(0,1fr)] place-items-center py-[1.5vh]">
      <div />
      {/* The scroll artwork is shown whole (it used to be bg-cover in a
          fixed box, which cropped its rollers off): the box is locked to
          the image's own 2128:1432 ratio and made as large as the space
          left under the title allows (container-query units off the
          wrapper). Text inside is sized in cqh - % of the scroll's own
          height - so it scales with the scroll and always fits. */}
      <div className="w-full h-full min-h-0 flex items-center justify-center" style={{ containerType: "size" }}>
        <div
          className="relative bg-no-repeat bg-center bg-size-[100%_100%] flex flex-col items-center justify-center"
          style={{
            backgroundImage: "url('/member-top-bottom-scroll.png')",
            width: `min(92cqw, calc(100cqh * ${SCROLL_RATIO}))`,
            aspectRatio: `${SCROLL_RATIO}`,
            containerType: "size",
          }}
        >
          <div className="absolute top-[10%] left-[18%] right-[18%] text-center text-[3.6cqh] text-[#30261c]">个人名卷 · Personal Profile</div>
          <div className="relative grid grid-cols-[50%_50%] w-[72%] h-[62%]">
            <div className="flex flex-col justify-center min-h-0 pl-[4%]">
              <div className="text-stone-600 text-[3cqh] font-normal font-['LXGW_WenKai_TC'] [text-shadow:_0px_4px_4px_rgb(0_0_0_/_0.40)]">
                <p className="mb-[.6cqh]">注册时间: <span className="font-normal">{registerDate}</span></p>
                <p>加入天数: <span className="font-normal">{joinDays}天</span></p>
              </div>
              <div className="flex flex-col mt-[6cqh] w-[100%] justify-start items-start">
                <h1 className="text-[13cqh] text-stone-800 font-normal font-['Zihunfengmingshoushu'] leading-[1.1]">{chineseName}</h1>
                <h2 className="ml-[1rem] text-stone-800 text-[6.5cqh] font-normal" style={{ fontFamily: "Sekaiwo" }}>{englishName}</h2>
                <div className="ml-[5%] w-[75%] mt-[2cqh] py-[1.6cqh] pl-[8%] bg-[url('/tp_num_bg.png')] bg-no-repeat bg-center bg-cover text-left text-[3.6cqh] text-amber-100 font-normal tracking-wide" style={{ fontFamily: "Quicksand" }}>{tpNumber}</div>
              </div>
            </div>
            {/* 3 x 2 so the six club logos fit; each cell shrinks its logo
                to fit rather than growing the panel. */}
            <div className="min-h-0 rounded-2xl shadow-md p-[5%] grid grid-cols-3 grid-rows-2 gap-[4%] bg-blend-overlay backdrop-blur-lg place-items-center self-center h-[85%]">
              {Object.entries(clubLogos).map(([club, { light, dark, alt }]) => (
                <img key={club} src={clubs.includes(club as ClubName) ? light : dark} alt={alt} className="w-full h-full min-h-0 object-contain" />
              ))}
            </div>
          </div>
          <div className="absolute right-[9.5%] text-stone-600 font-normal text-[2.8cqh] writing-vertical" style={{ fontFamily: "MaShanZheng", letterSpacing: "2cqh" }}>启程之年{yearChinese}</div>
        </div>
      </div>
    </section>
  );
};

export default PersonalProfile;
