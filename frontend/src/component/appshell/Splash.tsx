import { useEffect, useMemo, useState } from 'react';

const LOADING_MESSAGES = [
  '正在进入学会内容…',
  '正在检查更新…',
  '正在同步近期活动…',
  '准备开启华文学会主页…',
];

export default function Splash() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 3000;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((performance.now() - start) / duration) * 100));
      setProgress(next);
    }, 35);

    const done = window.setTimeout(() => {
      setProgress(100);
      setVisible(false);
      window.clearInterval(timer);
    }, duration + 60);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(done);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  const currentMessage = useMemo(() => {
    const index = Math.min(
      LOADING_MESSAGES.length - 1,
      Math.floor((progress / 100) * LOADING_MESSAGES.length)
    );
    return LOADING_MESSAGES[index];
  }, [progress]);

  if (!visible) return null;

  return (
    <div className="clcs-splash clcs-stage" role="status" aria-label="正在进入华文学会">
      <span className="clcs-corner tl" />
      <span className="clcs-corner tr" />
      <span className="clcs-corner bl" />
      <span className="clcs-corner br" />
      <div className="clcs-splash-content">
        <div className="clcs-orbit">
          <span className="clcs-ring ring-one" />
          <span className="clcs-ring ring-two" />
          <div className="clcs-splash-logo">
            <img src="/logo/clcs_logo.webp" alt="APU CLCS" />
          </div>
        </div>

        <h1>亚太科技大学华文学会</h1>
        <p className="clcs-splash-subtitle">Asia Pacific University Chinese Language &amp; Culture Society</p>
        <p className="clcs-splash-motto">以文会友 · 传承文化</p>

        <div className="clcs-load-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="clcs-load-label">
          <span>{currentMessage}</span>
          <span>{progress}%</span>
        </div>
      </div>
      <small className="clcs-splash-credit">CHINESE LANGUAGE &amp; CULTURE SOCIETY</small>
    </div>
  );
}
