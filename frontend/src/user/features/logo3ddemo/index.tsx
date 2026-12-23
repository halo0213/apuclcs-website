import TiltLogo from "./TiltLogo";
import ThreeLogoPlane from "../../../component/threelogoplane/threelogoplane";
import "./logo3ddemo.css";

const LOGO_SRC = "/clcs_logo.webp";

const Logo3DDemoPage = () => {
  return (
    <div className="logo3d-demo">
      <h1>Logo 3D 效果试验</h1>
      <p className="logo3d-demo-sub">把 header 的 logo 分别放进两种效果里,鼠标移上去试试看。</p>

      <div className="logo3d-demo-grid">
        <section className="logo3d-demo-panel">
          <h2>视差 / 倾斜卡片(Tilt)</h2>
          <p>鼠标移到卡片上,logo 会跟着倾斜并带高光。</p>
          <TiltLogo src={LOGO_SRC} alt="APU CLCS Tilt Logo" />
        </section>

        <section className="logo3d-demo-panel">
          <h2>Three.js 3D 贴图平面</h2>
          <p>鼠标移到画面上控制旋转;移开后自动缓慢旋转,带真实灯光。</p>
          <ThreeLogoPlane src={LOGO_SRC} />
        </section>
      </div>
    </div>
  );
};

export default Logo3DDemoPage;
