import React from "react";
import styles from "./Team_BannerAnnounce.module.css";

interface BannerProps {
  logoSrc: string;
  mainTitle: string;
  subText: string;
  noteImg: string;
  lineImg: string;
}

const TeamBannerAnnounce: React.FC<BannerProps> = ({
  logoSrc,
  mainTitle,
  subText,
  noteImg,
  lineImg,
}) => {
  return (
    <div className={styles.banner}>
      <div className={styles.container}>
        {/* Logo */}
        <img src={logoSrc} alt="Logo" className={styles.logo} />

        {/* 文本 */}
        <div className={styles.text}>
          <h1>{mainTitle}</h1>
          <div className={styles.subRow}>
            <p>{subText}</p>
            <img src={noteImg} alt="APUCLCS" className={styles.note} />
            <img src={lineImg} alt="APUCLCS" className={styles.line} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamBannerAnnounce;
