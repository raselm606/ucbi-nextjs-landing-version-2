"use client";

import { useState } from "react";
import {
  FiActivity, FiArrowDownCircle, FiArrowUpCircle, FiCheckCircle,
  FiCircle, FiDownload, FiLayers, FiLink,
} from "react-icons/fi";
import styles from "./StakingVaultGuide.module.css";

const flows = {
  deposit: [
    { title: "Request deposit", role: "Holder", Icon: FiArrowDownCircle, copy: "The deposit request is queued for the next settlement cycle." },
    { title: "Valuation", role: "Valuation provider", Icon: FiActivity, copy: "The provider publishes the valuation used to price vault shares." },
    { title: "Settlement", role: "Curator", Icon: FiCheckCircle, copy: "The curator settles the deposit and mints shares at the published valuation." },
    { title: "Claim shares", role: "Holder · Optional", Icon: FiDownload, copy: "Available shares can be claimed into the holder’s wallet." },
  ],
  redeem: [
    { title: "Request redemption", role: "Holder", Icon: FiArrowUpCircle, copy: "The redemption request is queued with the vault shares for settlement." },
    { title: "Valuation", role: "Valuation provider", Icon: FiActivity, copy: "The published valuation determines the value of the requested shares." },
    { title: "Settlement", role: "Curator", Icon: FiCheckCircle, copy: "The curator settles the request and sets the underlying assets aside." },
    { title: "Claim assets", role: "Holder", Icon: FiDownload, copy: "The settled underlying assets can be withdrawn to the holder’s wallet." },
  ],
};

const facts = [
  { label: "Network", value: "Binance Smart Chain", Icon: FiLink },
  { label: "Deposit asset", value: "UCBI", Icon: FiCircle },
  { label: "Vault share", value: "sUCBI", Icon: FiLayers },
];

export default function StakingVaultGuide() {
  const [flow, setFlow] = useState("deposit");

  return <section className={styles.section} aria-labelledby="vault-guide-title">
    <div className={styles.inner}>
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}><span /> Vault guide</p>
          <h2 id="vault-guide-title">Understand the <em>vault lifecycle</em></h2>
          <p className={styles.description}>Explore how requests move through the Lagoon vault from valuation to settlement and claiming.</p>
        </div>
        <div className={styles.facts} aria-label="Vault information">
          {facts.map(({ label, value, Icon }) => <div className={styles.fact} key={label}>
            <Icon aria-hidden="true" />
            <div><span>{label}</span><strong>{value}</strong></div>
          </div>)}
        </div>
      </div>
      <div className={styles.guide}>
        <div className={styles.guideHeader}>
          <div><p className={styles.smallLabel}>Lifecycle overview</p><h3>{flow === "deposit" ? "Deposit flow" : "Redemption flow"}</h3></div>
          <div className={styles.switcher} role="group" aria-label="Choose lifecycle">
            <button type="button" aria-pressed={flow === "deposit"} onClick={() => setFlow("deposit")}><FiArrowDownCircle aria-hidden="true" /> Deposit</button>
            <button type="button" aria-pressed={flow === "redeem"} onClick={() => setFlow("redeem")}><FiArrowUpCircle aria-hidden="true" /> Redeem</button>
          </div>
        </div>
        <ol className={styles.steps} aria-live="polite">
          {flows[flow].map(({ title, role, Icon, copy }, index) => <li key={title}>
            <div className={styles.stepTop}><span className={styles.stepIcon}><Icon aria-hidden="true" /></span><span className={styles.number}>0{index + 1}</span></div>
            <h4>{title}</h4>
            <span className={styles.role}>{role}</span>
            <p>{copy}</p>
          </li>)}
        </ol>
        <p className={styles.note}>This overview describes the process shown by Lagoon. Timing depends on the vault’s settlement cycle.</p>
      </div>
    </div>
  </section>;
}
