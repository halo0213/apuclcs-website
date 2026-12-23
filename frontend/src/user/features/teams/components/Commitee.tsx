import React from "react";
import { TeamPhone, useTeamPhone } from "../TeamPageParts";

export interface CommiteeProps {
  photoUrl: string;
  outerImageUrl: string;
  innerCircleColor: string;
  badgeImageUrl: string;
  badgeText: string;
  name: string;
  phone?: string;
}

const Commitee: React.FC<CommiteeProps> = ({
  photoUrl,
  outerImageUrl,
  innerCircleColor,
  badgeImageUrl,
  badgeText,
  name,
  phone,
}) => {
  const configuredPhone=useTeamPhone(name,badgeText);
  return (
    <div className="team-committee-card">
      <div className="team-committee-portrait">
        <span className="team-committee-circle" style={{backgroundColor:innerCircleColor}}/>
        <img className="team-committee-frame" src={outerImageUrl} alt="" />
        <img className="team-committee-photo" src={photoUrl} alt={name} />
        <div className="team-committee-badge">
          <img src={badgeImageUrl} alt="" />
          <span>{badgeText}</span>
        </div>
      </div>
      <span className="team-committee-name">{name}</span>
      <TeamPhone phone={phone||configuredPhone}/>
    </div>
  );
};

export default Commitee;
