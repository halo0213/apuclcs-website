import inkPracticeBg from "../../../../../assets/img/background/team/ink_practice_bg.png";
import inkPracticeBtnImg from "../../../../../assets/img/team/ink_practice_btn.png";
export interface inkPracticeProps {
  img?: string;
  title?: string;
  desc?: string;
  link?: string;
}

const InkPractice = ({ img, title, desc, link }: inkPracticeProps) => {
  return (
    <div className="team-ink-practice h-[100%] bg-no-repeat bg-center bg-cover w-[90%] rounded-[1rem] grid grid-rows-[55%_20%_19%] place-items-center gap-[2%]" style={{ backgroundImage: `url(${inkPracticeBg})` }}>
      <div className="flex items-center justify-center pt-[5%]">
        <img src={img} className="w-[90%]" loading="lazy" />
      </div>
      <div className="grid grid-rows-[50%_50%] h-[100%] w-[100%] place-items-center">
        <span className="text-white text-[2rem]">{title}</span>
        <span className="text-white block text-center font-wenkai text-[1.2rem] whitespace-pre-line">
          {desc}
        </span>
      </div>
      <a className="grid place-items-center" href={link}>
        <img
          src={inkPracticeBtnImg}
          className="w-[80%] cursor-pointer"
          loading="lazy"
        />{" "}
      </a>
    </div>
  );
};

export default InkPractice;
