"use client";

import { useState } from "react";
import styles from "./StakingExample.module.css";

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export default function StakingYieldCalculator() {
  const [input, setInput] = useState("10000");
  const amount = Math.max(0, Number(input) || 0);
  const rewards = amount * 0.06;

  return <div className={styles.calculation}>
    <div className={styles.cardHeader}>
      <div><p className={styles.cardLabel}>Illustrative scenario</p><h3>One year overview</h3></div>
      <span className={styles.period}>12 months</span>
    </div>
    <label className={styles.amountField}>
      <span>Deposit amount</span>
      <span className={styles.amountInput}>
        <input type="number" min="0" max="1000000000000" step="any" value={input}
          onChange={(event) => {
            const value = event.target.value;
            if (value === "" || (Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 1e12)) setInput(value);
          }} />
        <b>UCBI</b>
      </span>
    </label>
    <div className={styles.metrics} aria-live="polite">
      <div><span>Initial deposit</span><strong>{format.format(amount)}</strong><small>UCBI</small></div>
      <div><span>Potential rewards</span><strong className={styles.reward}>+{format.format(rewards)}</strong><small>UCBI</small></div>
      <div><span>Illustrative total</span><strong>{format.format(amount + rewards)}</strong><small>UCBI</small></div>
    </div>
    <div className={styles.bar} role="img" aria-label={`Illustrative deposit ${format.format(amount)} UCBI and potential rewards ${format.format(rewards)} UCBI`}>
      {amount > 0 && <><span /><span /></>}
    </div>
    <div className={styles.legend}><span>Initial deposit</span><span>Potential rewards</span></div>
    <p className={styles.disclaimer}>This example assumes the 6% target is achieved without compounding. Rewards are not guaranteed.</p>
  </div>;
}
