import VerticalWord from "./VerticalWord";
import { useEffect, useState } from "react";

interface Props {
  img: string;
  introText?: string;
  name?: string;
  className?: string;
  speach1?: string;
  speach2?: string;
  position?: string;
  nameShort?: string;
}

const IntroGroupLeft = ({
  img,
  introText,
  name,
  className,
  speach1,
  speach2,
  position,
  nameShort,
}: Props) => {
  let firstHalf = "";
  let secondHalf = "";
  if (speach2) {
    const mid = Math.ceil(speach2.length / 2);
    firstHalf = speach2.slice(0, mid);
    secondHalf = speach2.slice(mid);
  }

  const [screenWidth, setScreenWidth] = useState<number | null>(null);
  useEffect(() => {
    const getScrollbarWidth = () => {
      const scrollDiv = document.createElement("div");
      scrollDiv.style.width = "100px";
      scrollDiv.style.height = "100px";
      scrollDiv.style.overflow = "scroll";
      scrollDiv.style.position = "absolute";
      scrollDiv.style.top = "-9999px";
      document.body.appendChild(scrollDiv);
      const width = scrollDiv.offsetWidth - scrollDiv.clientWidth;
      document.body.removeChild(scrollDiv);
      return width;
    };

    setScreenWidth(window.innerWidth - getScrollbarWidth());
  }, []);

  if (screenWidth === null) return null;

  return (
    <div
      className="grid grid-rows-[10%_90%] bg-[url('/clcs_president_intro_bg.webp')] bg-no-repeat bg-center bg-cover min-h-[40rem]"
      style={{ minWidth: `${screenWidth}px` }}
    >
      <div
        className="flex items-center font-bold tracking-widest text-[2rem] pt-[1rem] pl-[5rem]"
        style={{ fontFamily: "Quicksand, sans-serif" }}
      >
        <span>PRESIDENT</span>
      </div>
      <div
        className={`grid grid-cols-[15%_5%_5%_43%_20%_12%] min-w-[1280px] min-h-[30rem] [grid-template-areas:'intro_speach1_speach2_pic_desc_blank_name'] place-items-center p-0 m-0 relative${
          className ? ` ${className}` : ""
        }`}
      >
        <div className="[grid-area:intro] relative h-[100%] place-content-center">
          <VerticalWord size="5rem">{introText}</VerticalWord>
        </div>

        <div className="[grid-area:speach1] mb-[15dvh] relative place-content-center">
          <VerticalWord size="2.5rem" className="font-wenkai leading-tight">
            {speach1}
          </VerticalWord>
        </div>

        {speach2 && (
          <div className="[grid-area:speach2] flex mt-[10dvh] relative">
            <VerticalWord size="2.5rem" className="font-wenkai leading-tight">
              {firstHalf}
            </VerticalWord>
            <VerticalWord size="2.5rem" className="font-wenkai leading-tight">
              {secondHalf}
            </VerticalWord>
          </div>
        )}

        {/* Img */}
        <div className="[grid-area:pic] h-[100%] relative flex items-center justify-center">
          <img
            src={img}
            alt="CLCS President Introduction"
            className="object-contain max-h-[95vh] scale-130 transform -translate-y-[15%]"
            loading="lazy"
          />
        </div>

        <div className="[grid-area:desc] flex h-[100%] justify-center items-center z-1">
          <VerticalWord size="6rem" className="mr-[1dvw] mb-[35dvh]">
            {name}
          </VerticalWord>

          <VerticalWord size="1.5rem" className="font-wenkai leading-tight mr-[1dvw] mb-[2dvh]">
            亚太科技大学
          </VerticalWord>

          <VerticalWord size="1.5rem" className="font-wenkai leading-tight mt-[30dvh] mr-[15dvw]">
            {position}
          </VerticalWord>
          <div
            className="[grid-area:name] flex items-start justify-center absolute right-0 -top-[15%]"
            style={{ fontFamily: "Zihunfengmingshoushu" }}
          >
            <VerticalWord size="2200%" className="text-[rgb(248,245,236)] opacity-[0.8] z-0">
              {nameShort}
            </VerticalWord>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroGroupLeft;
