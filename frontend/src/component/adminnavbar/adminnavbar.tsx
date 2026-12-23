import { Link, useLocation } from "react-router-dom";

const ADMIN_LINKS = [
  { label: "Dashboard", to: "/admin" },
  { label: "Poster 上传", to: "/upload" },
  { label: "Committee", to: "/admin/committee" },
];

const AdminNavbar = () => {
  const { pathname } = useLocation();

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "0 24px",
        height: 56,
        background: "#1f1a17",
        color: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <span style={{ fontWeight: 700, letterSpacing: 1 }}>CLCS ADMIN</span>
      <div style={{ display: "flex", gap: 8, flex: 1 }}>
        {ADMIN_LINKS.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            style={{
              padding: "6px 14px",
              borderRadius: 8,
              color: "#fff",
              textDecoration: "none",
              background: pathname === l.to ? "rgba(255,255,255,0.18)" : "transparent",
            }}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <Link to="/" style={{ color: "#ffffffb3", textDecoration: "none", fontSize: 14 }}>
        ← 返回网站
      </Link>
    </nav>
  );
};

export default AdminNavbar;
