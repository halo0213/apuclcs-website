interface props {
  contents: string[];
  advertise: string;
  cardBg?: string;
}

const TrainingCard2 = ({ contents, advertise, cardBg }: props) => {
  return (
    <div
      className="team-training-card w-full h-auto min-h-[20rem] py-8 bg-no-repeat bg-center bg-size-[100%_115%] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="text-[clamp(24px,7vw,32px)] max-w-[70%] block text-center mb-[2dvh]">
        训练内容
      </div>
      <div className="text-[clamp(18px,5vw,23px)] max-w-[70%] block text-center mb-[4dvh]">
        训练重点包括：
      </div>
      <div className="items-center justify-center mb-[4dvh]">
        {contents.map((content) => (
          <div key={content} className="text-[clamp(14px,3.5vw,16px)] font-wenkai">🔹 {content}</div>
        ))}
      </div>
      <div className="text-[clamp(14px,3.8vw,17px)] font-wenkai max-w-[60%] font-bold block text-center whitespace-pre-line">
        {advertise}
      </div>
    </div>
  );
};

export default TrainingCard2;
