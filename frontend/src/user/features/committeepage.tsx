import "./staticpage.css";

const positions = [
  "会长 President",
  "副会长 Vice President",
  "秘书 Secretary",
  "财政 Treasurer",
  "策划组长 Programme Head",
  "宣传组长 Publicity Head",
];

const CommitteePage = () => {
  return (
    <div className="static-page">

      {/* HERO */}
      <div className="static-hero">
        <span className="static-hero-en">BOD Structure</span>
        <h1>理事会架构</h1>
        <p className="static-hero-desc">
          认识带领学会的开发团队成员。
        </p>
      </div>

      {/* 理事会成员 */}
      <section className="static-section">
        <div className="static-section-title">
          <h2>理事会成员</h2>
          <span className="en">Committee Members</span>
        </div>

        <div
          className="placeholder-grid"
          style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
        >
          {positions.map((pos) => (
            <div key={pos} className="placeholder-card">
              <div className="placeholder-avatar" />
              <span>{pos}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default CommitteePage;
