import React from "react";
import styles from "./Mobile_debate_BannerAnnounce.module.css";
import chatImg from "../../../../../assets/img/team/chat.png";

const MobileDebate: React.FC = () => {
  return (
    <div className={styles.mobileBanner}>
      <img src={chatImg} alt="音符" className={styles.note} />
      <p className={styles.text}>辩论组</p>
    </div>
  );
};

export default MobileDebate;
