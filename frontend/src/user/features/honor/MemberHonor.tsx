const MemberHonor = () => (
  <section
    className="relative w-full shrink-0 h-[20%] bg-[url('/member_hoh_titlebg.png')] bg-no-repeat bg-center bg-cover flex flex-col justify-center items-center
    pb-[1rem] overflow-hidden"
  >
    <h1 className="text-[clamp(2rem,5.5vh,3.2rem)] text-[#2E241A] mb-2 leading-tight">会员荣誉榜</h1>
    <span
      className="bg-[url('/hall_of_honor_title_bg.png')] bg-no-repeat bg-center bg-contain px-[2rem] py-[.6rem] text-[1.1rem] rounded-[.4rem] text-[rgba(241,222,197,1)] font-semibold"
      style={{ fontFamily: "Quicksand" }}
    >
      Member's Hall of Honor
    </span>
  </section>
);

export default MemberHonor;
