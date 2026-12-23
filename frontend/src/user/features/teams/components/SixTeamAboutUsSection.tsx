import SixTeamAboutUs from "./SixTeamAboutUs";


interface props {
    alignment?: "left" | "right";
    title : string;
    engTitle : string;
    description : string;
    bgImageUrl: string;
    largerArtwork?: boolean;
}


const SixTeamAboutUsSection = ({ alignment = "left", title, engTitle, description, bgImageUrl, largerArtwork = false }: props) => {
  return (
    <>
    <div className={`team-about-section bg-no-repeat bg-center p-[4%] relative w-full min-h-[28rem] h-auto flex items-center ${largerArtwork ? "orchestra-about-art" : ""} ${alignment === "right" ? "justify-end" : "justify-start"}`} style={{ backgroundImage: `url(${bgImageUrl})`,backgroundSize:"cover" }}>
        <SixTeamAboutUs title={title} engTitle={engTitle} description={description} />
    </div>
    </>
  )
}

export default SixTeamAboutUsSection
