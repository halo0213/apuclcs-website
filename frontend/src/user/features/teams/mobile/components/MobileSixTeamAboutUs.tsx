interface SixTeamAboutUsProps {
    title : string;
    engTitle : string;
    description : string;
    gap?: string;
}

const SixTeamAboutUs = ({ title, engTitle, description, gap = "35%" }: SixTeamAboutUsProps) => {
  return (
    <div className="team-about-copy w-full max-w-[620px] grid place-items-center gap-6 px-4" style={{ rowGap: `clamp(1.5rem, ${gap}, 2.5rem)` }}>
        {/* upper part */}
        <div className="grid place-items-center w-full">
            <div className="text-[2rem]">{title}</div>
            <div className="text-[rgba(241,222,197,1)] bg-[rgba(145,30,22,1)] px-[3%] py-[.5%] rounded-[.5rem] font-bold" style={{fontFamily: "Quicksand"}}>{engTitle}</div>
        </div>
        <div className="px-[5%] font-wenkai whitespace-pre-wrap w-full h-auto flex justify-start items-start text-[1rem] leading-relaxed">{description}</div>

    </div>
  )
}

export default SixTeamAboutUs