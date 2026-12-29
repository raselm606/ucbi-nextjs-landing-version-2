import Image from "next/image";
import styles from "./ApproachStep.module.css";

export default function ApproachStep({ number, title, copy, itemClassName, iconSrc }) {
  return (
    <article className={`${itemClassName} ${styles.item}`}>
      <div className={styles.header}>
        <Image
          className={styles.icon}
          src={iconSrc || `/images/corporate/fo/fi${Number(number)}.png`}
          alt=""
          width={40}
          height={40}
        />
        <span className={styles.number}>{number}</span>
      </div>
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}
