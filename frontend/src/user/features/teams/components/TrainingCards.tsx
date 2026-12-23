import TrainingCard1 from "./TrainingCard1";
import TrainingCard2 from "./TrainingCard2";
import TrainingCard3 from "./TrainingCard3";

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

const TrainingCards = ({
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
      className="team-training grid gap-6 place-items-center py-8 bg-no-repeat bg-center bg-cover w-full pb-[2%] min-h-0"
      style={{ backgroundImage: `url(${bgUrl})` }}
    >
      <div className="flex flex-col justify-center items-center">
        <div className="text-[2.5rem] mb-[1rem]">训练资讯</div>
        <div
          style={{ fontFamily: "Quicksand" }}
          className="p-[.3rem_1.5rem] bg-[rgba(145,30,22,1)] rounded-[.5rem] text-[rgba(241,222,197,1)] text-[1.3rem]"
        >
          Training Information
        </div>
      </div>
      <div className="flex items-stretch justify-center w-full max-w-[1320px]">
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

export default TrainingCards;
