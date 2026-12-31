import Link from "next/link";
import { FiArrowUpRight, FiArrowDownLeft, FiGift, FiLayers, FiLogOut } from "react-icons/fi";
import StakingYieldCalculator from "./StakingYieldCalculator";
import styles from "./StakingExample.module.css";

const vaultUrl = "https://app.lagoon.finance/vault/56/0x681d3607caa94b72b85f922b59a20de604bda8ef";

const participationDetails = [
  { label: "Deposit conditions", Icon: FiArrowDownLeft },
  { label: "Withdrawal process", Icon: FiLogOut },
  { label: "Reward distribution", Icon: FiGift },
];

export default function StakingExample() {
  return <>
    <section className={styles.example} id="staking-example" aria-labelledby="staking-example-title">
      <div className={styles.exampleLayout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}><span /> Yield illustration</p>
          <h2 className={styles.heading} id="staking-example-title">Understanding <em>UCBI Earn</em></h2>
          <p className={styles.description}>See how the targeted annual yield could translate into additional UCBI over one year</p>
          <div className={styles.target}><strong>6%</strong><span>Target annual yield</span></div>
        </div>
        <StakingYieldCalculator />
      </div>
    </section>
    <section className={styles.status} aria-labelledby="staking-status-title">
      <div className={styles.statusPanel}>
        <div className={styles.statusIntro}>
          <p className={styles.darkEyebrow}><span /> Development update</p>
          <h2 className={styles.heading} id="staking-status-title">Explore the <em>Lagoon vault</em></h2>
          <p>Explore the vault on Lagoon Finance while UCBI Earn is in development and follow the upcoming release of participation details</p>
          <Link className={styles.button} href={vaultUrl} target="_blank" rel="noreferrer">
            View vault on Lagoon Finance <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.statusCard}>
          <div className={styles.statusCardHeader}>
            <span className={styles.icon}><FiLayers aria-hidden="true" /></span>
            <span className={styles.badge}><i /> In development</span>
          </div>
          <h3>Participation details</h3>
          <p>Further information will be communicated once the solution is fully operational</p>
          <ul>
            {participationDetails.map(({ label, Icon }) => <li key={label}>
              <span className={styles.detailIcon}><Icon aria-hidden="true" /></span>
              <span className={styles.detailLabel}>{label}</span>
              <span className={styles.pending}>Pending</span>
            </li>)}
          </ul>
        </div>
      </div>
    </section>
  </>;
}
