import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";

import "./postercard.css";

interface Props {
  /** Poster image shown on the front face. */
  src: string;
  /** Event name (Chinese) shown on the back face, above the English name. */
  nameZh: string;
  /** Event name (English) shown on the back face, below the Chinese name. */
  nameEn: string;
}

/** How far the card swings to either side while the cursor drives it, in degrees. */
const POINTER_SWING = 70;
/** Must match postercard.css's poster-card-spin duration. */
const SPIN_SECONDS = 28;

/**
 * A poster rendered as a slowly spinning card: the poster image on the front,
 * the event's name (Chinese over English) on the back. Pure CSS 3D transforms
 * (no WebGL) - a gentle up/down float on the outer wrapper, a continuous left
 * auto-spin on the card, and pointing at it with the mouse takes over the
 * spin to follow the cursor instead.
 */
const PosterCard = ({ src, nameZh, nameEn }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pointerAngle, setPointerAngle] = useState<number | null>(null);
  const [resumeDelay, setResumeDelay] = useState(0);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 (left edge) .. 1 (right edge)
    setPointerAngle((px - 0.5) * 2 * POINTER_SWING);
  };

  const handlePointerLeave = () => {
    // Hand back to the auto-spin from wherever the pointer left it, instead
    // of snapping to the animation's own start angle (0deg) - fold the exit
    // angle into the spin's 0..-360 cycle and start the animation that many
    // seconds "in" via a negative delay, so playback picks up mid-cycle.
    if (pointerAngle !== null) {
      let angleInCycle = pointerAngle % 360;
      if (angleInCycle > 0) angleInCycle -= 360;
      const elapsed = (-angleInCycle / 360) * SPIN_SECONDS;
      setResumeDelay(-elapsed);
    }
    setPointerAngle(null);
  };

  const style: CSSProperties =
    pointerAngle !== null
      ? { transform: `rotateY(${pointerAngle}deg)` }
      : { animationDelay: `${resumeDelay}s` };

  return (
    <div className="poster-card-wrap">
      <div className="poster-card-float">
        <div
          ref={cardRef}
          className={`poster-card${pointerAngle !== null ? " is-manual" : ""}`}
          style={style}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="poster-card-face poster-card-front">
            <img src={src} alt="活动海报" />
          </div>
          <div className="poster-card-face poster-card-back">
            <p className="poster-card-back-zh">{nameZh}</p>
            <p className="poster-card-back-en">{nameEn}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PosterCard;
