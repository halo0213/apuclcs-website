import type { ReactNode } from "react";

interface Props {
  size: string;
  children: ReactNode;
  className?: string;
}

/** Stacks a string one character per line (vertical Chinese-style text). */
const VerticalWord = ({ size, children, className }: Props) => {
  if (typeof children !== "string") {
    console.warn("VerticalWord expects a string as children.");
    return null;
  }

  return (
    <div
      className={`flex flex-col items-center leading-none${className ? ` ${className}` : ""}`}
      style={{ fontSize: size }}
    >
      {children.split("").map((char, index) => (
        <h1 className="relative" key={index}>
          {char}
        </h1>
      ))}
    </div>
  );
};

export default VerticalWord;
