import InkPractice from "./InkPractice";
import type { inkPracticeProps } from "./InkPractice";
import FlipCard from "./FlipCard";
import { useState } from "react";
import inkNookTitleBg from "../../../../assets/img/background/team/ink_nook_title_bg.png";
import inkNookBg from "../../../../assets/img/background/team/ink_nook_bg.png";
import inkNookSmallTitleBg from "../../../../assets/img/background/team/ink_nook_small_title_bg.png";
import inkCardBg from "../../../../assets/img/background/team/ink_card_bg.png";

export interface ytLinks {
  ytCode?: string;
  desc?: string;
}

export interface CardData {
  id: number;
  icon: string;
  front: string;
  back_title: string;
  back: string;
}

interface inkNookProps {
  inkPracticeProps: inkPracticeProps[];
  ytLinks: ytLinks[];
  cardData: CardData[];
}

const InkNook = ({ inkPracticeProps, ytLinks, cardData }: inkNookProps) => {
  const [flippedStates, setFlippedStates] = useState<boolean[]>(
    Array(cardData.length).fill(false)
  );

  const handleFlip = (index: number, isHovering: boolean) => {
    setFlippedStates((prev) => {
      const newStates = [...prev];
      newStates[index] = isHovering;
      return newStates;
    });
  };


  return (
    <div
      className="team-ink-nook h-[270dvh] w-full min-h-[135rem] grid grid-rows-[20%_80%] place-items-center"
      
    >
      <div className="team-ink-header bg-no-repeat bg-center bg-size-[100%_100%] w-[100%] h-[100%] flex justify-center items-center flex-col" style={{ backgroundImage: `url(${inkNookTitleBg})` }}>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <span className="text-[4rem] relative">习墨小角落</span>
        <span
          style={{ fontFamily: "Quicksand" }}
          className="bg-[rgba(145,30,22,1)] p-[.3rem_6.5rem] rounded-[.5rem] text-[rgba(241,222,197,1)] text-[1.2rem] relative"
        >
          Ink Nook
        </span>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <span className="font-wenkai text-[1.5rem]">
          一处简静之所，让书法初学者轻松踏上笔墨之路。
        </span>
      </div>
      <div className="team-ink-body h-[100%] w-[100%] bg-no-repeat bg-center bg-size-contain grid grid-rows-[36%_30%_32%] place-items-center gap-[1%]" style={{ backgroundImage: `url(${inkNookBg})` }}>
        <div className="team-ink-section grid grid-rows-[25%_75%] place-items-center h-[100%] w-[100%]">
          <span className="bg-no-repeat bg-center bg-cover text-[3rem] text-white p-[2.5rem_4rem]" style={{ backgroundImage: `url(${inkNookSmallTitleBg})` }}>
            字帖精选
          </span>
          <div className="team-ink-items h-[100%] w-[100%] flex justify-center items-center gap-[6rem]">
            {inkPracticeProps.map((inkPracticeProp, index) => (
              <InkPractice
                key={index}
                img={inkPracticeProp.img}
                title={inkPracticeProp.title}
                desc={inkPracticeProp.desc}
                link={inkPracticeProp.link}
              />
            ))}
          </div>
        </div>
        <div className="team-ink-section grid grid-rows-[25%_75%] place-items-center h-[100%] w-[100%]">
          <span className="bg-no-repeat bg-center bg-cover text-[3rem] text-white p-[2.5rem_4rem]" style={{ backgroundImage: `url(${inkNookSmallTitleBg})` }}>
            视频教学
          </span>
          <div className="team-ink-items h-[100%] w-[100%] flex justify-center items-center gap-[3%]">
            {ytLinks.map((ytLink, index) => (
              <div key={index} className="grid grid-rows-[85%_15%] w-[30%] h-[100%] place-items-center">
                <iframe
                  width="100%"
                  height="95%"
                  src={`https://www.youtube.com/embed/${ytLink.ytCode}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
                <span
                  style={{ fontFamily: "Ma Shan Zheng" }}
                  className="text-[1.5rem]"
                >
                  {ytLink.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="team-ink-section grid grid-rows-[25%_75%] place-items-center h-[100%] w-[100%]">
          <span className="bg-no-repeat bg-center bg-cover text-[3rem] text-white p-[2.5rem_4rem]" style={{ backgroundImage: `url(${inkNookSmallTitleBg})` }}>
            墨趣小知
          </span>
          <div className="team-ink-items h-[100%] w-[100%] flex justify-center items-center gap-[6rem]">
            {cardData.map((card, index) => (
              <div
                key={card.id}
                className="team-ink-flip w-[20%] h-[85%] flex justify-center items-center"
                onMouseEnter={() => handleFlip(index, true)}
                onMouseLeave={() => handleFlip(index, false)}
              >
                <FlipCard
                  key={card.id}
                  isFlipped={flippedStates[index]}
                  flipDirection="vertical"
                  containerStyle={{ width: "100%", height: "100%" }}
                >
                  <div
                    key="front"
                    className="bg-no-repeat bg-center bg-size-[100%_100%] w-[100%] h-[100%] flex justify-center items-center flex-col" style={{ backgroundImage: `url(${inkCardBg})` }}
                  >
                    <img src={card.icon} className="w-[20%]" loading="lazy" />
                    <br></br>
                    <span className="text-[1.7rem] block text-center whitespace-break-spaces">
                      {card.front}
                    </span>
                  </div>

                  <div
                    key="back"
                    className="bg-no-repeat bg-center bg-size-[100%_100%] w-[100%] h-[100%] flex flex-col justify-center items-center" style={{ backgroundImage: `url(${inkCardBg})` }}
                  >
                    <img src={card.icon} className="w-[10%]" loading="lazy" />
                    <br></br>
                    <span className="text-[2rem] block text-center whitespace-break-spaces">
                      {card.back_title}
                    </span>
                    <br></br>
                    <span className="w-[75%] font-wenkai block text-center">
                      {card.back}
                    </span>
                  </div>
                </FlipCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InkNook;
