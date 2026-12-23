import "./staticpage.css";

import { teams } from "./teamdata";

type TeamPageProps = {
  slug: string;
};

const BOD_ROWS = [1, 2, 4].map((count, rowIndex) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${rowIndex}-${i}`,
    name: `成员 ${i + 1}`,
  }))
);

const TeamPage = ({ slug }: TeamPageProps) => {
  const team = teams.find((t) => t.slug === slug);
  const teamName = team?.zh ?? "小组";

  return (
    <div className="static-page team-page">

      {/* HERO */}
      <div className="static-hero">
        <span className="static-hero-en">{team?.en ?? "Team"}</span>
        <h1>{teamName}</h1>
      </div>

      {/* =========================
          TOP BANNER — main visual + staggered photo cluster
      ========================= */}
      <section className="static-section">

        <div className="team-banner-row">

          <div className="placeholder-card team-banner-main">
            主视觉 Banner
          </div>

          <div className="team-banner-cluster">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="placeholder-card team-banner-cluster-item">
                照片 {i + 1}
              </div>
            ))}
          </div>

        </div>

        <p className="team-banner-caption">
          {teamName}的简介内容待补充——这里放一段介绍这个小组是做什么的、平时活动内容、招募方向之类的文字说明。
        </p>

      </section>


      {/* =========================
          关于 XX组
      ========================= */}
      <section className="static-section">

        <div className="static-section-title static-section-title--centered">
          <h2>关于{teamName}</h2>
          <span className="en">About the Team</span>
        </div>

        <div className="team-about-row">

          <div className="placeholder-avatar team-about-avatar" />

          <p className="team-about-desc">
            这里是{teamName}的详细介绍文字待补充，可以说明小组的成立背景、宗旨、特色活动、过往成就等内容，让访客更了解这个小组。
          </p>

        </div>

      </section>


      {/* =========================
          精彩瞬间
      ========================= */}
      <section className="static-section">

        <div className="static-section-title static-section-title--centered static-section-title--with-action">
          <div>
            <h2>精彩瞬间</h2>
            <span className="en">Highlights</span>
          </div>

          <a href="#" className="view-more-link">
            更多回顾 ›
          </a>
        </div>

        <div className="team-highlights-stack">
          <div className="placeholder-card team-highlights-item team-highlights-item-1">
            照片待补充
          </div>
          <div className="placeholder-card team-highlights-item team-highlights-item-2">
            照片待补充
          </div>
        </div>

      </section>


      {/* =========================
          小组 BOD
      ========================= */}
      <section className="static-section">

        <div className="static-section-title static-section-title--centered">
          <h2>小组 BOD</h2>
          <span className="en">Committee</span>
        </div>

        <div className="team-bod-pyramid">
          {BOD_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="team-bod-row">
              {row.map((member) => (
                <div key={member.id} className="team-bod-member">
                  <div className="placeholder-avatar" />
                  <span>{member.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

      </section>


      {/* =========================
          小组资讯 — fee/time + practice schedule
      ========================= */}
      <section className="static-section">

        <div className="static-section-title static-section-title--centered">
          <h2>小组资讯</h2>
          <span className="en">Team Info</span>
        </div>

        <div className="team-info-columns">

          <div className="team-info-col">
            <h3>会员费用与时间</h3>
            <div className="placeholder-card team-info-card">
              费用与时间待补充
            </div>
          </div>

          <div className="team-info-col">
            <h3>日常练习时间</h3>
            <div className="placeholder-card team-info-card">
              练习时间待补充
            </div>
          </div>

        </div>

      </section>


      {/* =========================
          加入学会!
      ========================= */}
      <section className="static-section">

        <div className="static-section-title static-section-title--centered">
          <h2>加入{teamName}!</h2>
        </div>

        <div className="placeholder-card team-join-box">
          加入说明待补充——可以放报名条件、联系方式等内容
        </div>

        <div className="team-join-buttons">
          <a href="#" className="team-join-btn team-join-btn--filled">
            报名表格 Register
          </a>
          <a href="#" className="team-join-btn team-join-btn--outline">
            联系我们 Contact Us
          </a>
        </div>

      </section>

    </div>
  );
};

export default TeamPage;
