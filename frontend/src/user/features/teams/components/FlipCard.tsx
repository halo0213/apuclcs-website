import type { CSSProperties, ReactNode } from "react";

// Stand-in for react-card-flip (which only supports React 18): children are
// [front, back], flipped with a CSS 3D rotation
interface FlipCardProps {
  isFlipped: boolean;
  flipDirection?: "horizontal" | "vertical";
  containerStyle?: CSSProperties;
  children: [ReactNode, ReactNode];
}

const FlipCard = ({ isFlipped, flipDirection = "horizontal", containerStyle, children }: FlipCardProps) => {
  const axis = flipDirection === "vertical" ? "rotateX" : "rotateY";
  const face: CSSProperties = {
    position: "absolute",
    inset: 0,
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  return (
    <div style={{ perspective: 1000, ...containerStyle }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.6s",
          transform: isFlipped ? `${axis}(180deg)` : "none",
        }}
      >
        <div style={face}>{children[0]}</div>
        <div style={{ ...face, transform: `${axis}(180deg)` }}>{children[1]}</div>
      </div>
    </div>
  );
};

export default FlipCard;
