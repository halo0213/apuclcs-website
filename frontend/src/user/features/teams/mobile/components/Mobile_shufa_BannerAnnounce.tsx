import React from "react";
import styles from "./Mobile_shufa_BannerAnnounce.module.css";
import brushImg from "../../../../../assets/img/team/brush.png";

const MobileShufa: React.FC = () => {
  return (
    <div className={styles.mobileBanner}>
      <img src={brushImg} alt="音符" className={styles.note} />
      <p className={styles.text}>书法组</p>
    </div>
  );
};

export default MobileShufa;
