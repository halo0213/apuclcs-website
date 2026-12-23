import React from "react";
import styles from "./Mobile_coc_BannerAnnounce.module.css";
import musicLogo from "../../../../../assets/img/team/music_logo.png";

const MobileCoc: React.FC = () => {
  return (
    <div className={styles.mobileBanner}>
      <img src={musicLogo} alt="音符" className={styles.note} />
      <p className={styles.text}>华乐组</p>
    </div>
  );
};

export default MobileCoc;
