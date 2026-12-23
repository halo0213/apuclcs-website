import TrainingCard1 from "./MobileTrainingCard1";
import TrainingCard2 from "./MobileTrainingCard2";
import TrainingCard3 from "./MobileTrainingCard3";

interface props {
  bgUrl?: string;
  location?: string;
  time?: string;
  hiring?: string;
  remark?: string;
  contents: string[];
  advertise: string;
  fees: string[];
  desc?: string;
  link?: string;
  cardBg ?: string;
}

const MobileTrainingCards = ({
  bgUrl,
  location,
  time,
  hiring,
  remark,
  contents,
  advertise,
  fees,
  desc,
  link,
  cardBg,
}: props) => {

  return (
    <div
      className="team-training grid place-items-center gap-6 py-8 bg-no-repeat bg-center bg-cover w-full h-auto"
      style={{ backgroundImage: `url(${bgUrl})` }}
    >
      <div className="flex flex-col justify-center items-center">
        <div className="text-[2rem] mb-[1rem]">训练资讯</div>
        <div
          style={{ fontFamily: "Quicksand" }}
          className="p-[.3rem_1.5rem] bg-[rgba(145,30,22,1)] rounded-[.5rem] text-[rgba(241,222,197,1)] text-[1.3rem]"
        >
          Training Information
        </div>
      </div>
      <div className="grid place-items-center w-full max-w-[540px] gap-4">
        <TrainingCard1
          cardBg={cardBg}
          location={location}
          time={time}
          hiring={hiring}
          remark={remark}
        />
        <TrainingCard2 contents={contents} advertise={advertise} cardBg={cardBg} />
        <TrainingCard3 fees={fees} desc={desc} link={link} cardBg={cardBg} />
      </div>
    </div>
  );
};

export default MobileTrainingCards;
