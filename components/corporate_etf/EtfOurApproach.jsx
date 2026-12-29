import ApproachStep from "@/components/shared/ApproachStep/ApproachStep";
import stepStyles from "@/components/shared/ApproachStep/ApproachStep.module.css";
import Link from "next/link";
import styles from "../corporate/corporate.module.css";

const steps = [
  { number: "01", title: "Wallet Overview", copy: "View wallet balances and token holdings", icon: "wallet_overview.png" },
  { number: "02", title: "Transaction Tracking", copy: "Track transfers fees and confirmations", icon: "transaction_tracking.png" },
  { number: "03", title: "PDF Reports", copy: "Download wallet or transaction reports", icon: "pdf_reports.png" },
];

export default function EtfOurApproach() {
  return (
    <section className={`${styles.page} ${styles.approach}`} id="about">
      <div className={`${styles.approachGrid} ${stepStyles.grid}`}>
        <div className={styles.approachIntro}>
          <p className={styles.eyebrow}>Blockchain Explorer</p>
          <h2 className={styles.approachTitle}>Wallets and Transactions<br /><span className={styles.approachAccent}>Across Three Networks</span></h2>
          <p style={{ textAlign: "justify", fontSize: "12px" }} className={styles.approachCopy}>
            Explore public activity on Bitcoin Ethereum and BNB Smart Chain from a single interface</p>
          <Link className={styles.textLink} href="#etf-flows">Open the explorer &nbsp; →</Link>
        </div>
        {steps.map(({ number, title, copy, icon }) => (
          <ApproachStep key={number} number={number} title={title} copy={copy} iconSrc={`/images/corporate/fo/fa/${icon}`} itemClassName={styles.approachItem} />
        ))}
      </div>
    </section>
  );
}
