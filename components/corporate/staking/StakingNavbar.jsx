"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/images/corporate/logo.png";
import { openOurTeamModal } from "@/components/corporate/OurTeamModal/OurTeamModal";
import styles from "@/components/corporate/corporate.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "#staking-approach" },
  { label: "Markets", href: "#staking-markets" },
  { label: "Advisory", href: "https://advisory.ucbibanking.io" },
  { label: "ETF", href: "/etf" },
  { label: "Staking", href: "/staking" },
  { label: "Blog", href: "#staking-blog" },
  { label: "Governance", href: "#corporate-team-modal", modal: true },
  { label: "Contact", href: "#contact" },
];

export default function StakingNavbar() {
  return <header className={`${styles.page} ${styles.navbar}`}>
    <nav className={styles.navInner} aria-label="Main navigation">
      <Link className={styles.brand} href="/" aria-label="UCBI home">
        <Image src={Logo} width={130} height={44} alt="UCBI Banking" priority />
      </Link>
      <ul className={styles.navLinks}>
        {links.map(({ label, href, modal }) => <li key={label}>
          <Link className={label === "Staking" ? styles.active : ""} href={href}
            onClick={modal ? (event) => { event.preventDefault(); openOurTeamModal(); } : undefined}>
            {label}
          </Link>
        </li>)}
      </ul>
      <div className={styles.navActions}>
        <details className={styles.language}>
          <summary aria-label="Select language">
            <svg className={styles.languageIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3.5 9h17M3.5 15h17M12 3c2.3 2.4 3.5 5.4 3.5 9s-1.2 6.6-3.5 9c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3Z" />
            </svg><span>EN</span>
          </summary>
        </details>
        <Link className={styles.memberButton} href="https://dashboard.ucbibanking.io" target="_blank" rel="noreferrer">Member Access <span aria-hidden="true">→</span></Link>
      </div>
    </nav>
  </header>;
}
