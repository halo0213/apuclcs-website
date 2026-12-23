interface props {
  fees: string[];
  desc?: string;
  link?: string;
  cardBg?: string;
}

const TrainingCard3 = ({ fees, desc, link, cardBg }: props) => {
  return (
    <div
      className="team-training-card w-full h-auto min-h-[20rem] py-8 bg-no-repeat bg-center bg-size-[100%_115%] flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${cardBg})` }}
    >
      <div className="text-[clamp(24px,7vw,32px)] max-w-[70%] block text-center mb-[2dvh]">
        费用与报名
      </div>
      <div className="text-[clamp(14px,3.5vw,16px)] font-wenkai max-w-[60%] block text-center mb-[2dvh]">
        {desc}
      </div>
      <div className="text-[clamp(18px,5vw,23px)] max-w-[70%] block text-center mb-[2dvh]">
        舞蹈训练费用：
      </div>
      <div className="items-center justify-center mb-[2dvh]">
        {fees.map((fee) => (
          <div key={fee} className="text-[clamp(14px,3.5vw,16px)] font-wenkai">&bull; {fee}</div>
        ))}
      </div>
      <div className="text-[clamp(18px,5vw,23px)] max-w-[70%] block text-center mb-[2dvh]">
        报名方法：
      </div>
      <div className="text-[clamp(14px,3.5vw,16px)] font-wenkai max-w-[60%] block text-center mb-[2dvh]">
        请点击下方链接填写表格，正式加入我们 ⬇️
      </div>
      <div className="text-[clamp(14px,3.8vw,17px)] font-wenkai max-w-[60%] block text-center">
        👉
        <a className="cursor-pointer underline text-red-800" href={link}>
          立即报名
        </a>
      </div>
    </div>
  );
};

export default TrainingCard3;
