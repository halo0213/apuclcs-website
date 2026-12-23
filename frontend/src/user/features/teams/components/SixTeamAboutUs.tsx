interface SixTeamAboutUsProps {
    title : string;
    engTitle : string;
    description : string;
}

const SixTeamAboutUs = ({ title, engTitle, description }: SixTeamAboutUsProps) => {
  return (
    <div className="team-about-copy w-[60%] max-w-[700px] grid place-items-center gap-6 py-8">
        {/* upper part */}
        <div className="grid place-items-center w-full">
            <div className="text-[2.5rem]">{title}</div>
            <div className="text-[rgba(241,222,197,1)] bg-[rgba(145,30,22,1)] px-[3%] py-[.5%] rounded-[.5rem] font-bold" style={{fontFamily: "Quicksand"}}>{engTitle}</div>
        </div>
        <div className="font-wenkai whitespace-pre-wrap w-full flex justify-start items-start text-[1.1rem] leading-relaxed">{description}</div>

    </div>
  )
}

export default SixTeamAboutUs