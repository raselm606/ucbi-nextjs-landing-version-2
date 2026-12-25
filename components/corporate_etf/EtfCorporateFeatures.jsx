import Image from "next/image";
import Link from "next/link";
import styles from "./EtfCorporateFeatures.module.css";

const features = [
  { title: "Private Equity",
    href:"https://doc.ucbibanking.io/ucbi_whitepaper",
     copy: "Private subscription for shares in UCBI Group Technologies", image: "/images/corporate/fo/pi1.png" },
  { title: "Token Overview", 
    href:"https://etf.ucbibanking.io/", copy: "Multichain token used in the Group’s liquidity operations", 
    image: "/images/corporate/fo/pi2.png" },
  { title: "Advisory", 
    href:"https://advisory.ucbibanking.io/", copy: "Institutional advisory on digital assets and blockchain", 
    image: "/images/corporate/fo/pi3.png" },
  { title: "Markets", 
    href:"https://advisory.ucbibanking.io/", copy: "A network of partners across Europe Middle East and APAC", 
    image: "/images/corporate/fo/pi4.png" },
];

export default function EtfCorporateFeatures() {
  return (
    <section className={styles.features} id="etf-solutions" aria-label="UCBI services">
      <div className={styles.featureGrid}>
        {features.map(({ title, copy, image, href }) => (
          <article className={styles.feature} key={title}>
            <Image className={styles.featureIcon} src={image} alt="" width={45} height={45} />
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <Link className={styles.textLink} href={href}>Learn more &nbsp; →</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
