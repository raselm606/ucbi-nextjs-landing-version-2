import Link from "next/link";
import CorporateMembershipForm from "@/components/corporate/CorporateMembershipForm";
import styles from "@/components/corporate/corporate.module.css";

export default function StakingHero() {
  return (
    <section className={`${styles.page} ${styles.hero}`} data-page-hero>
      <div className={styles.heroInner}>
        <div className={styles.heroCopyColumn}>
          <p className={styles.eyebrow}>UCBI Earn &nbsp; | &nbsp; Lagoon Finance &nbsp; | &nbsp; Staking</p>
          <h1 className={styles.heroTitle}>UCBI Earn Rewards<br />for <span className={styles.accent}>Long-Term Holders</span></h1>
          <p className={styles.heroCopy}>
            Discover our planned staking solution powered by Lagoon Finance with a targeted annual yield of 6% paid in UCBI tokens</p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="#staking-approach">Explore UCBI Earn <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondaryButton} href="https://app.lagoon.finance/vault/56/0x681d3607caa94b72b85f922b59a20de604bda8ef" target="_blank" rel="noreferrer">View Vault</Link>
          </div>
        </div>
        <CorporateMembershipForm />
      </div>
    </section>
  );
}
