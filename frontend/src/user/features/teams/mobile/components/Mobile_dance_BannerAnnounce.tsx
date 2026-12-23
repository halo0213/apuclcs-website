import React from "react";
import styles from "./Mobile_dance_BannerAnnounce.module.css";
import dancingImg from "../../../../../assets/img/team/Dancing.png";

const MobileDance: React.FC = () => {
  return (
    <div className={styles.mobileBanner}>
      <img src={dancingImg} alt="音符" className={styles.note} />
      <p className={styles.text}>舞蹈组</p>
    </div>
  );
};

export default MobileDance;
