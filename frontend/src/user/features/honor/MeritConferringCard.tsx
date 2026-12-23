import { useState } from "react";

interface Activity { name: string; position: string; desc: string }
interface Role { period: string; position: string; desc: string }
interface Props { activities?: Activity[]; roles?: Role[] }

const MeritConferringCard = ({ activities = [], roles = [] }: Props) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rolePage, setRolePage] = useState(1);
  const currentActivities = activities.slice((currentPage - 1) * 7, currentPage * 7);
  const currentRoles = roles.slice((rolePage - 1) * 3, rolePage * 3);

  return (
    <div className="w-full h-full bg-[url('/MeritConferringCardBg.png')] bg-no-repeat bg-center bg-size-[100%_100%] grid grid-rows-[20%_80%] place-items-center">
      <div className="grid place-items-center w-full">
        <div className="text-[3.5rem]">众勋封赐</div>
        <div className="bg-[url('/MeritConferringCardTitleBg.png')] bg-no-repeat bg-center bg-size-[100%_100%] px-[3%] pt-[.5%] pb-[.8%] rounded-[.5rem] font-bold text-[rgba(241,222,197,1)]" style={{ fontFamily: "Quicksand" }}>Conferring of Merits</div>
      </div>
      <div className="w-full h-full grid grid-cols-[10%_40%_40%_10%] place-items-center px-[2%] pb-[2%]">
        <div />
        <div className="w-[85%] h-full bg-[url('/MeritConferringCardInnerBgLong.png')] bg-no-repeat bg-center bg-size-[100%_100%] grid grid-rows-[10%_80%_10%] place-items-center py-[2%]">
          <div className="bg-[url('/MeritConferringCardSignBg.png')] bg-no-repeat bg-center bg-size-[100%_100%] px-[4%] py-[1.5%] text-[1.5rem] text-[rgba(241,222,197,1)]">活动荣誉勋章</div>
          {activities.length ? <div className="w-full h-full grid grid-rows-[7%_93%] px-[5%] py-[1%] gap-[2%]">
            <div className="grid grid-cols-2 text-center border-b-3 border-[rgba(104,35,2,1)] text-[rgba(104,35,2,1)] font-bold text-[150%]"><span>活动名称</span><span>职位</span></div>
            <div className="grid grid-rows-[repeat(7,_minmax(0,_1fr))]">
              {currentActivities.map((activity, index) => <div key={index} className="grid grid-cols-2 text-[rgba(104,35,2,1)] border-b border-[rgba(104,35,2,1)] place-items-center"><span>{activity.name}</span><span className="w-full grid pl-[20%]"><b>{activity.position}</b><small className="truncate">{activity.desc}</small></span></div>)}
            </div>
          </div> : <div className="grid place-items-center"><img src="/panda.png" width="100%" /><span className="text-[rgba(104,35,2,1)] text-[1.5rem]">还没有活动纪录，快去参加活动吧！</span></div>}
          <div className="flex gap-4">{Array.from({ length: Math.ceil(activities.length / 7) }).map((_, index) => <button key={index} onClick={() => setCurrentPage(index + 1)} className={`px-4 py-2 rounded-md font-bold cursor-pointer ${currentPage === index + 1 ? "bg-[rgba(104,35,2,1)] text-[rgba(241,222,197,1)]" : "bg-[rgba(241,222,197,1)] text-[rgba(104,35,2,1)]"}`}>{index + 1}</button>)}</div>
        </div>
        <div className="grid grid-rows-[40%_58%] place-items-center w-full h-full gap-[2%]">
          <div className="w-[85%] h-full bg-[url('/MeritConferringCardInnerBgShort.png')] bg-no-repeat bg-center bg-size-[100%_100%] grid grid-rows-[15%_85%] place-items-center py-[2%]"><div className="bg-[url('/MeritConferringCardSignBg.png')] bg-no-repeat bg-center bg-size-[100%_100%] px-[4%] py-[1.5%] text-[1.4rem] text-[rgba(241,222,197,1)]">理事荣誉勋章</div></div>
          <div className="w-[85%] h-full bg-[url('/MeritConferringCardInnerBgShort.png')] bg-no-repeat bg-center bg-size-[100%_100%] grid grid-rows-[15%_70%_15%] place-items-center py-[2%]">
            <div className="bg-[url('/MeritConferringCardSignBg.png')] bg-no-repeat bg-center bg-size-[100%_100%] px-[4%] py-[1.5%] text-[1.4rem] text-[rgba(241,222,197,1)]">任职/封号</div>
            {roles.length ? <div className="w-full h-full px-[5%] text-[rgba(104,35,2,1)]"><div className="grid grid-cols-2 text-center font-bold border-b-3 border-[rgba(104,35,2,1)]"><span>任职期间</span><span>职位</span></div>{currentRoles.map((role, index) => <div key={index} className="grid grid-cols-2 place-items-center border-b border-[rgba(104,35,2,1)] h-[28%] text-sm"><span>{role.period}</span><span className="grid"><b>{role.position}</b><small className="truncate">{role.desc}</small></span></div>)}</div> : <div className="grid place-items-center"><img src="/panda.png" width="50%" /><span>还没有任职纪录，快去参加委员会吧！</span></div>}
            <div className="flex gap-4">{Array.from({ length: Math.ceil(roles.length / 3) }).map((_, index) => <button key={index} onClick={() => setRolePage(index + 1)} className={`px-3.5 py-1.5 rounded-md font-bold cursor-pointer ${rolePage === index + 1 ? "bg-[rgba(104,35,2,1)] text-[rgba(241,222,197,1)]" : "bg-[rgba(241,222,197,1)] text-[rgba(104,35,2,1)]"}`}>{index + 1}</button>)}</div>
          </div>
        </div>
        <div />
      </div>
    </div>
  );
};

export default MeritConferringCard;
