export interface CommiteeProps {
  photoUrl: string;
  outerImageUrl: string;
  innerCircleColor: string;
  badgeImageUrl: string;
  badgeText: string;
  name: string;
  nameEn?: string;
}

export default function Commitee({photoUrl,badgeText,name,nameEn}:CommiteeProps){
  return <article className="about-committee-person">
    <div className="about-committee-portrait"><img src={photoUrl} alt={name} loading="lazy"/></div>
    <span className="about-committee-role">{badgeText}</span>
    <strong>{name}</strong>
    {nameEn&&<small>{nameEn}</small>}
  </article>;
}
