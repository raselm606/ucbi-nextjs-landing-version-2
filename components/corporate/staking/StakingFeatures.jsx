import Image from "next/image";
import styles from "./StakingFeatures.module.css";

const features = [
  { title: "Target Yield", copy: "A targeted annual yield of 6% subject to actual performance", icon: "target-yield" },
  { title: "UCBI Rewards", copy: "Earn potential rewards paid in UCBI tokens", icon: "ucbi-rewards" },
  { title: "Lagoon Vault", copy: "A dedicated vault for UCBI token deposits", icon: "lagoon-vault" },
  { title: "Long-Term Holding", copy: "Keep exposure to UCBI while participating", icon: "long-term-holding" },
];

export default function StakingFeatures() {
  return <section className={styles.features} aria-label="UCBI Earn features">
    <div className={styles.featureGrid}>
      {features.map(({ title, copy, icon }) => <article className={styles.feature} key={title}>
        <Image className={styles.featureIcon} src={`/images/corporate/staking/icons/${icon}.svg`} alt="" width={45} height={45} />
        <div><h3>{title}</h3><p>{copy}</p></div>
      </article>)}
    </div>
  </section>;
}
