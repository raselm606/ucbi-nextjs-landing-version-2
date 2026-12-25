"use client";

import { useEffect, useState } from "react";
import styles from "./FooterMarket.module.css";

const markets = [
  { city: "London", zone: "Europe/London" },
  { city: "Paris", zone: "Europe/Paris" },
  { city: "Dubai", zone: "Asia/Dubai" },
  { city: "Singapore", zone: "Asia/Singapore" },
  { city: "Hong Kong", zone: "Asia/Hong_Kong" },
  { city: "New York", zone: "America/New_York" },
];

const clocks = markets.map((market) => ({
  ...market,
  formatter: new Intl.DateTimeFormat("en-GB", {
    timeZone: market.zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }),
}));

export function FooterPhones() {
  return (
    <div className={styles.phones} aria-label="Telephone contacts">
      <a href="tel:+442034456388"><span>UK</span> +44 20 3445 6388</a>
      <a href="tel:+33184160139"><span>FR</span> +33 1 84 16 01 39</a>
    </div>
  );
}

export default function FooterMarketClock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className={styles.clock} aria-label="Global market clock">
      <div className={styles.clockTitle}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 8.5h20M2 15.5h20M12 2c3 2.5 4.5 6 4.5 10S15 19.5 12 22c-3-2.5-4.5-6-4.5-10S9 4.5 12 2Z" />
        </svg>
        <span>Global<br />Market Clock</span>
      </div>
      {clocks.map(({ city, zone, formatter }) => (
        <div className={styles.market} key={zone}>
          <span>{city}</span>
          <time dateTime={now?.toISOString()}>{now ? formatter.format(now) : "--:--"}</time>
        </div>
      ))}
    </section>
  );
}
