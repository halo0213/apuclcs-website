import { useEffect } from "react";

import MemberHonor from "./honor/MemberHonor";
import PersonalProfile from "./honor/PersonalProfile";
import HallOfBandges from "./honor/HallOfBandges";
import type { Badge } from "./honor/HallOfBandges";
import MeritConferringCard from "./honor/MeritConferringCard";
import { allEvents } from "./events/eventdata";

// Placeholder badges - each one is tied to the event it was earned at
// (eventId -> the event details page); swap for real member data later.
const PLACEHOLDER_BADGES: { image: string; eventId: number; desc: string }[] = [
  { image: "/event_badge1.png", eventId: 1, desc: "hohoho" },
  { image: "/event_badge2.png", eventId: 2, desc: "我是简介" },
  { image: "/event_badge1.png", eventId: 3, desc: "这个活动" },
  { image: "/event_badge3.png", eventId: 4, desc: "看起来" },
  { image: "/event_badge1.png", eventId: 5, desc: "蛮不错的样子" },
  { image: "/event_badge3.png", eventId: 6, desc: "虽然我" },
  { image: "/event_badge1.png", eventId: 1, desc: "不知道" },
  { image: "/event_badge2.png", eventId: 2, desc: "这个是什么活动" },
  { image: "/event_badge1.png", eventId: 3, desc: "hahahaha" },
  { image: "/event_badge3.png", eventId: 4, desc: "hahahaha" },
];

const badges: Badge[] = PLACEHOLDER_BADGES.map((b, i) => {
  const event = allEvents.find((e) => e.eventId === b.eventId);
  return {
    id: i + 1,
    image: b.image,
    desc: b.desc,
    eventName: event?.eventName ?? "",
    eventNameEn: event?.eventNameEn,
    moreInfoHref: `/events/${b.eventId}`,
  };
});

const activities = [
  { name: "忆赋", position: "主席", desc: "选举结束举办文字竞赛1&2获得者*" },
  { name: "躲在下的巴沙", position: "会员", desc: "活动提议与执行" },
  { name: "拾乐", position: "秘书", desc: "任期2022-9号季" },
  { name: "忆赋", position: "主席", desc: "选举结束举办文字竞赛1&2获得者*" },
  { name: "躲在下的巴沙", position: "会员", desc: "活动提议与执行" },
  { name: "拾乐", position: "秘书", desc: "任期2022-9号季" },
  { name: "拾乐", position: "秘书", desc: "任期2022-9号季" },
  { name: "拾乐", position: "秘书", desc: "任期2022-9号季" },
];

const roles = [
  { period: "2024年9月-2025年9月", position: "外务", desc: "参与组织大学举办文艺竞赛1&2号举*" },
  { period: "2023年9月-2024年9月", position: "外务委员", desc: "参与组织大学举办文艺竞赛1&2号举*" },
  { period: "2023年9月-2024年9月", position: "外务委员", desc: "参与组织大学举办文艺竞赛1&2号举*" },
  { period: "2022年9月-2023年9月", position: "主席", desc: "选举结束举办文字竞赛1&2获得者*" },
];

const HonorPage = () => {
  // Same full-page scroll snapping as the About page: every block below is
  // exactly one screen (below the navbar) and a scroll jumps to the next.
  useEffect(() => {
    document.documentElement.classList.add("about-snap");
    return () => document.documentElement.classList.remove("about-snap");
  }, []);

  return (
    <div>
      {/* The 会员荣誉榜 title banner is far shorter than a screen, so it
          shares the first screen with the profile scroll below it. */}
      <div className="snap-section">
        <div className="h-full flex flex-col">
          <MemberHonor />
          <div className="flex-1 min-h-0">
            <PersonalProfile
              registerDate="2022-03-12"
              joinDays={1000}
              chineseName="卓俊杰"
              englishName="Toh Chun Jet"
              tpNumber="TP0123456"
              clubs={["media", "debate", "dance"]}
            />
          </div>
        </div>
      </div>
      <div className="snap-section">
        <HallOfBandges badges={badges} />
      </div>
      <div className="snap-section">
        <MeritConferringCard activities={activities} roles={roles} />
      </div>
    </div>
  );
};

export default HonorPage;
