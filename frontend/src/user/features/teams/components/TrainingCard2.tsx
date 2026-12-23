interface props {
  contents: string[];
  advertise: string;
  cardBg?: string;
}

const TrainingCard2 = ({ contents, advertise, cardBg }: props) => {
  return (
    <div
      className="team-training-card w-1/3 h-auto min-h-[27rem] py-10 bg-no-repeat bg-center bg-size-[90%_90%] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="text-[2rem] max-w-[70%] block text-center mb-[2dvh]">
        训练内容
      </div>
      <div className="text-[1.5rem] max-w-[70%] block text-center mb-[6dvh]">
        训练重点包括：
      </div>
      <div className="items-center justify-center mb-[8dvh]">
        {contents.map((content) => (
          <div key={content} className="text-[1.1rem] font-wenkai">🔹 {content}</div>
        ))}
      </div>
      <div className="text-[1rem] font-wenkai max-w-[60%] font-bold block text-center whitespace-pre-line">
        {advertise}
      </div>
    </div>
  );
};

export default TrainingCard2;
