import Image from "next/image";
import styles from "@/components/shared/ApproachStep/ApproachStep.module.css";

export default function StakingStep({ number, title, copy, icon, itemClassName }) {
  return <article className={`${itemClassName} ${styles.item}`}>
    <div className={styles.header}>
      <Image className={styles.icon} src={`/images/corporate/staking/icons/${icon}.svg`} alt="" width={40} height={40} />
      <span className={styles.number}>{number}</span>
    </div>
    <h3>{title}</h3><p>{copy}</p>
  </article>;
}
