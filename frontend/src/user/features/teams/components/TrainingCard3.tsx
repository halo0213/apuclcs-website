interface props {
  fees: string[];
  desc?: string;
  link?: string;
  cardBg?: string;
}

const TrainingCard3 = ({ fees, desc, link, cardBg }: props) => {
  return (
    <div
      className="team-training-card w-1/3 h-auto min-h-[27rem] py-10 bg-no-repeat bg-center bg-size-[90%_90%] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="text-[2rem] max-w-[70%] block text-center mb-[2dvh]">
        费用与报名
      </div>
      <div className="text-[1.1rem] font-wenkai max-w-[60%] block text-center mb-[2dvh]">
        {desc}
      </div>
      <div className="text-[1.5rem] max-w-[70%] block text-center mb-[2dvh]">
        舞蹈训练费用：
      </div>
      <div className="items-center justify-center mb-[2dvh]">
        {fees.map((fee) => (
          <div key={fee} className="text-[1rem] font-wenkai">&bull; {fee}</div>
        ))}
      </div>
      <div className="text-[1.5rem] max-w-[70%] block text-center mb-[2dvh]">
        报名方法：
      </div>
      <div className="text-[1rem] font-wenkai max-w-[60%] block text-center mb-[2dvh]">
        请点击下方链接填写表格，正式加入我们 ⬇️
      </div>
      <div className="text-[1rem] font-wenkai max-w-[60%] block text-center">
        👉
        <a className="cursor-pointer underline text-red-800" href={link}>
          立即报名
        </a>
      </div>
    </div>
  );
};

export default TrainingCard3;
