import Commitee from "./Commitee";
import type { CommiteeProps } from "./Commitee";
import { committeeSections } from "../../../pages/admin/BOD/committeestore";
import type { CommitteeMember } from "../../../pages/admin/BOD/committeestore";
import bodGold from "../../../assets/img/BOD/gold.png";
import "./about-layout.css";

export interface CommiteeGroup {
  label: string;
  rows: CommiteeProps[][];
}

export const buildCommiteeGroups = (members: CommitteeMember[]): CommiteeGroup[] =>
  committeeSections(members).map(({ group, rows }) => ({
    label: group,
    rows: rows.map((row) => row.map((m) => ({
      photoUrl: "/person.png",
      outerImageUrl: bodGold,
      innerCircleColor: "#405266",
      badgeImageUrl: "/badge.png",
      badgeText: m.position || "成员",
      name: m.nameZh || m.nameEn,
      nameEn: m.nameZh ? m.nameEn : undefined,
    }))),
  }));

interface Props {
  groups: CommiteeGroup[];
  bg: string;
  title?: string;
  engTitle?: string;
  desc?: string;
}

export default function CommiteeSection({groups,bg,title,engTitle,desc}:Props){
  return <section className="about-committee" style={{backgroundImage:`linear-gradient(#f7f4eef0,#f7f4eef0),url(${JSON.stringify(bg)})`}}>
    <header className="about-committee-header"><span className="about-overline">THE PEOPLE BEHIND CLCS</span>{title&&<h2>{title}</h2>}{engTitle&&<p>{engTitle}</p>}{desc&&<small>{desc}</small>}</header>
    <div className="about-committee-groups">{groups.map(group=><section className="about-committee-group" key={group.label}>
      <h3>{group.label}</h3><div className="about-committee-grid">{group.rows.flat().map((member,index)=><Commitee key={member.name+'-'+member.badgeText+'-'+index} {...member}/>)}</div>
    </section>)}</div>
  </section>;
}
