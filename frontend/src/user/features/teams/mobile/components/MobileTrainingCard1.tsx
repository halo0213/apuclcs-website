interface props {
  location?: string;
  time?: string;
  hiring?: string;
  remark?: string;
  cardBg?: string;
}

const TrainingCard1 = ({ location, time, hiring, remark, cardBg }: props) => {
  return (
    <div
      className="team-training-card w-full h-auto min-h-[20rem] py-8 bg-no-repeat bg-center bg-size-[100%_115%] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="text-[clamp(24px,7vw,32px)] max-w-[70%] mb-[2dvh] block text-center">
        训练时间&地点
      </div>
      <div className="text-[clamp(18px,5vw,23px)] max-w-[70%] block text-center">
        📍 地点:
      </div>
      <div className="text-[clamp(15px,4vw,18px)] font-wenkai max-w-[70%] mb-[2dvh] block text-center">
        {location}
      </div>
      <div className="text-[clamp(18px,5vw,23px)] max-w-[70%] block text-center">
        🕖 时间:
      </div>
      <div className="text-[clamp(14px,3.8vw,17px)] font-wenkai max-w-[70%] mb-[2dvh] block text-center">
        {time}
      </div>
      <div className="text-[clamp(14px,3.8vw,17px)] font-wenkai max-w-[60%] mb-[1dvh] block text-center">
        招募对象：{hiring}
      </div>
      <div className="text-[clamp(14px,3.5vw,16px)] font-wenkai max-w-[60%] font-bold block text-center">
        {remark}
      </div>
    </div>
  );
};

export default TrainingCard1;
