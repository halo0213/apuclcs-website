import React from "react";
import styles from "./Mobile_media_BannerAnnounce.module.css";
import cameraImg from "../../../../../assets/img/team/camera.png";

const MobileMedia: React.FC = () => {
  return (
    <div className={styles.mobileBanner}>
      <img src={cameraImg} alt="音符" className={styles.note} />
      <p className={styles.text}>媒体组</p>
    </div>
  );
};

export default MobileMedia;
