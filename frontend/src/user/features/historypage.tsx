import "./staticpage.css";

const milestones = [
  { year: "20XX", desc: "学会成立" },
  { year: "20XX", desc: "里程碑事件待补充" },
  { year: "20XX", desc: "里程碑事件待补充" },
  { year: "20XX", desc: "里程碑事件待补充" },
];

const HistoryPage = () => {
  return (
    <div className="static-page">

      {/* HERO */}
      <div className="static-hero">
        <span className="static-hero-en">History Memories</span>
        <h1>历史记录</h1>
        <p className="static-hero-desc">
          回顾学会走过的岁月，记录每一个重要的时刻。
        </p>
      </div>

      {/* 大事记 */}
      <section className="static-section">
        <div className="static-section-title">
          <h2>大事记</h2>
          <span className="en">Milestones</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {milestones.map((m, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  flex: "0 0 90px",

                  fontSize: 16,
                  fontWeight: 700,

                  color: "#8b1a1a",
                }}
              >
                {m.year}
              </div>

              <div className="placeholder-card" style={{ flex: 1, minHeight: 70 }}>
                {m.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HistoryPage;
