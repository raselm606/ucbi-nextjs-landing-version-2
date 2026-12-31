"use client";

import { useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import styles from "./GlobalPresence.module.css";
import teamModalStyles from "../OurTeamModal/OurTeamModal.module.css";

const regions = [
  { name: "USA", className: "usa", x: "20.42%", y: "21.43%", delay: "1.5s" },
  { name: "UK", className: "uk", x: "49.2%", y: "21%", delay: "0s" },
  { name: "Europe", className: "europe", x: "54.2%", y: "24.1%", delay: "0.3s" },
  { name: "Africa", className: "africa", x: "55.6%", y: "57.9%", delay: "0.6s" },
  { name: "Middle East", className: "middleEast", x: "62.5%", y: "38.6%", delay: "0.9s" },
  { name: "APAC", className: "apac", x: "80.6%", y: "48.3%", delay: "1.2s" },
];

export default function   GlobalPresence() {
  const modalRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const modal = modalRef.current;
    const video = videoRef.current;
    if (!modal || !video) return;

    const playVideo = () => {
      video.src = "https://www.youtube-nocookie.com/embed/tbBN3FEzyKg?autoplay=1&controls=1&rel=0&iv_load_policy=3&playsinline=1&loop=1&playlist=tbBN3FEzyKg";
    };
    const stopVideo = () => {
      video.src = "";
    };

    modal.addEventListener("shown.bs.modal", playVideo);
    modal.addEventListener("hidden.bs.modal", stopVideo);
    return () => {
      modal.removeEventListener("shown.bs.modal", playVideo);
      modal.removeEventListener("hidden.bs.modal", stopVideo);
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="global-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Global Presence</p>
          <h2 id="global-title">A Network Across<br /><em>Key Markets</em></h2>
          <p>UCBI operates through a network of partners and representatives across Europe the Middle East and APAC supporting institutional access and development opportunities</p>
          <button className={styles.button} type="button" data-bs-toggle="modal" data-bs-target="#corporate-film-modal">
            View Corporate Film <FiArrowRight />
          </button>
        </div>

        <div className={styles.map} role="img" aria-label="World map showing UCBI regions in the USA, United Kingdom, Europe, Africa, the Middle East and Asia Pacific">
          <div className={styles.mapStage}>
            <img className={styles.worldMap} src="/images/corporate/world-dotted.svg" alt="" />
            {regions.map((region) => (
              <div className={`${styles.marker} ${styles[`marker_${region.className}`]}`} key={region.name} style={{ left: region.x, top: region.y, "--pulse-delay": region.delay }}>
                <i />
                <span>{region.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={`modal fade ${teamModalStyles.modal}`} id="corporate-film-modal" ref={modalRef} tabIndex="-1" aria-label="Corporate film video" aria-hidden="true">
        <div className={`modal-dialog modal-dialog-centered ${teamModalStyles.dialog}`}>
          <div className={`modal-content ${styles.videoContent}`}>
            <section className={styles.videoLayout} aria-labelledby="corporate-film-title">
              <header className={styles.videoIntro}>
                <button type="button" className={`btn-close ${styles.videoClose}`} data-bs-dismiss="modal" aria-label="Close video" />
                <div className={styles.videoIntroContent}>
                  <p className={styles.videoEyebrow}>UCBI Banking <span /> Corporate Film</p>
                  <h2 id="corporate-film-title">Strategic <em>Advisory</em></h2>
                  <p className={styles.videoCopy}>Discover our vision for digital asset treasury management and institutional growth through advanced blockchain infrastructure</p>
                  <p className={styles.videoNote}>UCBI Banking Institutional Blockchain Solutions</p>
                </div>
              </header>
              <div className={styles.videoStage}>
                <div className={styles.videoFrame}>
                  <iframe ref={videoRef} title="UCBI Corporate Film" src="" allow="autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
