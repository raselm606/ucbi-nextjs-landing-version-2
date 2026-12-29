import Link from "next/link";
import CorporateMembershipForm from "../corporate/CorporateMembershipForm";
import styles from "../corporate/corporate.module.css";

export default function EtfHeroSection() {
  return (
    <section className={`${styles.page} ${styles.hero}`} data-page-hero>
      <div className={styles.heroInner}>
        <div className={styles.heroCopyColumn}>
          <p className={styles.eyebrow}>Institutional &nbsp; | &nbsp; Ethereum Spot &nbsp; | &nbsp; Real-Time Flows</p>
          <h1 className={styles.heroTitle}>Ethereum ETF Access<br />to <span className={styles.accent}>Market Insights</span></h1>
          <p className={styles.heroCopy}>
            Explore spot Ethereum ETFs and track institutional fund flows with clear digital asset market insights for informed investment decisions</p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="#etf-flows">Explore ETF Flows <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondaryButton} href="#top-exchanges">View Live Market</Link>
          </div>
        </div>
        <CorporateMembershipForm />
      </div>
    </section>
  );
}
