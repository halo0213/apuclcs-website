interface Props {
  size: string;
  children: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Stacks a string one character per line (vertical Chinese-style text). */
const VerticalText = ({ size, children, className, style }: Props) => {
  if (typeof children !== "string") {
    console.warn("VerticalText expects a string as children.");
    return null;
  }

  return (
    <div
      className={`flex flex-col items-center leading-none ${className || ""}`}
      style={{
        fontSize: size,
        ...style,
      }}
    >
      {children.split("").map((char, index) => (
        <h1 key={index}>{char}</h1>
      ))}
    </div>
  );
};

export default VerticalText;
