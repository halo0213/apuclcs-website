interface item {
    title :string,
    link: string,
}

interface items {
    items: item[]
}



const MobileJoinUs = ({items}:items) => {
  return (
    <div className="team-join-us w-full h-[30dvh] bg-[rgba(104,22,16,1)] grid grid-rows-[50%_50%] place-items-center">
      <div className="h-[100%] w-[100%] flex items-center justify-center">
        <span className="text-[15dvw] text-white">加入我们</span>
      </div>
      <div className="flex items-center justify-center w-[100%] h-[100%] gap-[10%]">
        {items.map((item) => (
          <a
            key={item.title}
            className="bg-[rgba(241,222,197,1)] text-[rgba(104,22,16,1)] text-[4dvw] w-[40%] h-[50%] text-center rounded-[.5rem] cursor-pointer flex items-center justify-center"
            style={{ fontFamily: "Quicksand" }}
            href={item.link}
          >
            {item.title}
          </a>
        ))}
      </div>
    </div>
  );
};

export default MobileJoinUs;
