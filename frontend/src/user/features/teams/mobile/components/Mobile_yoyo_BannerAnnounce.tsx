import React from "react";
import styles from "./Mobile_yoyo_BannerAnnounce.module.css";
import yoyoImg from "../../../../../assets/img/team/yoyo.png";

const MobileYoyo: React.FC = () => {
  return (
    <div className={styles.mobileBanner}>
      <img src={yoyoImg} alt="音符" className={styles.note} />
      <p className={styles.text}>扯铃组</p>
    </div>
  );
};

export default MobileYoyo;
