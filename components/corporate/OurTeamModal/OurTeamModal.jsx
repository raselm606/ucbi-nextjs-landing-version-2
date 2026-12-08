"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./OurTeamModal.module.css";

const teamProfiles = [
  { name: "Rachid Wadii", role: "Founder & Chief Executive Officer", email: "Rachid@ucbibanking.io", linkedin: "https://www.linkedin.com/in/wadii-el-rachidi?utm_source=share_via&utm_content=profile&utm_medium=member_android", image: "wadii.jpg" },
  { name: "Rasel Mahmud", role: "Chief Technology Officer", email: "Rasel@ucbibanking.io", linkedin: "https://www.linkedin.com/in/rasel-mahmud-2b104943b?utm_source=share_via&utm_content=profile&utm_medium=member_android", image: "rasel.jpg" },
  { name: "Yaakoub Khalfi", role: "Head of Corporate Development & Investor Relations", email: "Yaakoub@ucbibanking.io", linkedin: "https://www.linkedin.com/in/yaakoub-khalfi-280265302?utm_source=share_via&utm_content=profile&utm_medium=member_android", image: "yaakoub.jpg" },
  { name: "Stephane Frydrych", role: "Head of Market Analysis", email: "Stephane@ucbibanking.io", linkedin: "https://www.linkedin.com/in/frydrych-stephane-172130388?utm_source=share_via&utm_content=profile&utm_medium=member_android", image: "stephan.jpg" },
  { name: "Jeremy Perrier", role: "Head of Trading", email: "Jeremy@ucbibanking.io", linkedin: "https://www.linkedin.com/in/jeremy-perrier-a4258439b?utm_source=share_via&utm_content=profile&utm_medium=member_android", image: "jeremy.jpg" },
  { name: "Oumalek Lahoucine", role: "Head of Diversification", email: "oumalek@ucbibanking.io", linkedin: "https://www.linkedin.com/in/lahoucine-oumalek-379a69116?utm_source=share_via&utm_content=profile&utm_medium=member_android", image: "oumalek.jpg" },
];

export async function openOurTeamModal() {
  const { default: Modal } = await import("bootstrap/js/dist/modal");
  const element = document.getElementById("corporate-team-modal");
  if (element) Modal.getOrCreateInstance(element).show();
}

export default function OurTeamModal() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div className={`modal fade ${styles.modal}`} id="corporate-team-modal" tabIndex="-1" aria-labelledby="corporate-team-title" aria-hidden="true">
      <div className={`modal-dialog modal-dialog-centered ${styles.dialog}`}>
        <div className={`modal-content ${styles.content}`}>
          <section className={styles.teamLayout} aria-labelledby="corporate-team-title">
            <header className={styles.intro}>
              <button className={`btn-close ${styles.close}`} type="button" data-bs-dismiss="modal" aria-label="Close team profiles" />
              <div className={styles.introContent}>
                <p className={styles.eyebrow}>Governance <span /> Leadership</p>
                <h2 id="corporate-team-title">Executive <em>Leadership</em></h2>
                <p className={styles.introCopy}>Meet the people guiding UCBI Group Technologies across private equity, treasury, technology and governance.</p>
                <p className={styles.note}>The people shaping UCBI Group Technologies.</p>
              </div>
            </header>
            <div className={styles.profiles}>
              {teamProfiles.map((profile) => (
                <article className={styles.profile} key={profile.number}>
                  <div className={styles.portrait}>
                    <img src={`/images/corporate/teams/${profile.image}`} alt={profile.name} />
                  </div>
                  <div className={styles.profileCopy}>
                    <h3>{profile.name}</h3>
                    <p className={styles.role}>{profile.role}</p>
                    <a className={styles.email} href={`mailto:${profile.email}`}>{profile.email}</a>
                    <a className={styles.linkedin} href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${profile.name} on LinkedIn`}>LinkedIn <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
}
