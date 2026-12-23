import SixTeamAboutUs from "./MobileSixTeamAboutUs";


interface props {
    title : string;
    engTitle : string;
    description : string;
    bgImageUrl: string;
    gap ?: string;
}


const SixTeamAboutUsSection = ({title, engTitle, description, bgImageUrl, gap = "35%" }: props) => {
  return (
    <>
    <div className={`team-about-section bg-no-repeat bg-center bg-cover relative w-full min-h-[24rem] h-auto py-8 flex items-center justify-center`} style={{ backgroundImage: `url(${bgImageUrl})` }}>
        <SixTeamAboutUs title={title} engTitle={engTitle} description={description} gap={gap} />
    </div>
    </>
  )
}

export default SixTeamAboutUsSection