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
      className="team-training-card w-1/3 h-auto min-h-[27rem] py-10 bg-no-repeat bg-center bg-size-[90%_90%] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="text-[2rem] max-w-[70%] mb-[2dvh] block text-center">
        训练时间&地点
      </div>
      <div className="text-[1.35rem] max-w-[70%] block text-center">
        📍 地点:
      </div>
      <div className="text-[1rem] font-wenkai max-w-[70%] mb-[2dvh] block text-center">
        {location}
      </div>
      <div className="text-[1.35rem] max-w-[70%] block text-center">
        🕖 时间:
      </div>
      <div className="text-[1rem] font-wenkai max-w-[70%] mb-[2dvh] block text-center">
        {time}
      </div>
      <div className="text-[1rem] font-wenkai max-w-[60%] mb-[2dvh] block text-center">
        招募对象：{hiring}
      </div>
      <div className="text-[1rem] font-wenkai max-w-[60%] font-bold block text-center">
        {remark}
      </div>
    </div>
  );
};

export default TrainingCard1;
