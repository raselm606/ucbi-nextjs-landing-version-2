import StakingStep from "./StakingStep";
import stepStyles from "@/components/shared/ApproachStep/ApproachStep.module.css";
import Link from "next/link";
import styles from "@/components/corporate/corporate.module.css";

const steps = [
  { number: "01", title: "Hold UCBI", copy: "Keep UCBI in your wallet before depositing", icon: "hold-ucbi" },
  { number: "02", title: "Deposit to Vault", copy: "Deposit UCBI into the dedicated vault", icon: "deposit-vault" },
  { number: "03", title: "Earn Rewards", copy: "Receive rewards in UCBI if the target is achieved", icon: "earn-rewards-growth" },
];

export default function StakingApproach() {
  return (
    <section className={`${styles.page} ${styles.approach}`} id="staking-approach">
      <div className={`${styles.approachGrid} ${stepStyles.grid}`}>
        <div className={styles.approachIntro}>
          <p className={styles.eyebrow}>UCBI Earn Approach</p>
          <h2 className={styles.approachTitle}>How UCBI Earn Works<br /><span className={styles.approachAccent}>A Simple Staking Journey</span></h2>
          <p style={{ textAlign: "justify", fontSize: "12px" }} className={styles.approachCopy}>
            The planned process will let holders deposit UCBI into a dedicated Lagoon Finance vault and receive rewards in UCBI</p>
          <Link className={styles.textLink} href="#staking-example">See the example &nbsp; →</Link>
        </div>
        {steps.map(({ number, title, copy, icon }) => (
          <StakingStep key={number} number={number} title={title} copy={copy} icon={icon} itemClassName={styles.approachItem} />
        ))}
      </div>
    </section>
  );
}
