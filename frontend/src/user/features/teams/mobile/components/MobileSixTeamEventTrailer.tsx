import type { CarouselItem } from "./Mobile_Carousel";
import Carousel from "./Mobile_Carousel";
import buttonBg from "../../../../../assets/img/background/team/button_bg.webp";

interface props {
    title : string;
    engTitle : string;
    bgImageUrl: string;
    innerBgImageUrl?: string;
    slides: CarouselItem[];
    contextTitle: string;
    contextDescription: string;
    forumLink?: string;
}



const SixTeamEventTrailer = ({ title, engTitle, bgImageUrl, slides, contextTitle, contextDescription, forumLink }: props) => {
  return (
    <>
        <div className="team-trailer w-full h-[120dvh] bg-white grid grid-rows-[15%_42.5%_42.5%] place-items-center bg-size-[100%_100%] bg-center bg-no-repeat" style={{backgroundImage: `url(${bgImageUrl})`}}>
            {/* upper part */}
            <div className="grid place-items-center w-full h-full">
                <div className="text-[4rem]">{title}</div>
                <div className="text-[rgba(241,222,197,1)] bg-[rgba(145,30,22,1)] px-[4%] py-[1.5%] rounded-[.5rem] font-bold" style={{fontFamily: "Quicksand"}}>{engTitle}</div>
            </div>

            {/* Middle part */}
            <div className="w-[100%] h-[100%] flex items-center justify-center">
              <Carousel images={slides} />
            </div>

            {/* bottom part */}
              <div className="flex flex-col items-center justify-start w-[100%] h-[100%] gap-[3%]">
                <div className="text-[3.5rem] text-center">{contextTitle}</div>
                <div className="text-[1.5rem] whitespace-pre-wrap font-wenkai pl-[10%]">{contextDescription}</div>
                {/* Button */}
                <div className="bg-no-repeat bg-center bg-size-[100%_100%] rounded-[0.5rem] text-[1.5rem] text-[rgb(241,222,197)] px-[1.5rem] pb-[1rem] pt-[1.4rem] cursor-pointer" style={{ backgroundImage: `url(${buttonBg})` }}>
                  <a href={forumLink} target="_blank" rel="noopener noreferrer">
                    查看详情
                  </a>
                </div>
              </div>

        </div>
    </>
  )
}

export default SixTeamEventTrailer