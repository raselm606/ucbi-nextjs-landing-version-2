'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiActivity, FiArrowRight, FiArrowUp, FiBarChart2, FiFileText, FiGlobe, FiLayers, FiRepeat, FiX } from 'react-icons/fi';
import styles from './EtfSectionChooser.module.css';
import { etfSectionLinks } from './etfSectionLinks';

const destinations = [
  { id: 'kraken-ethereum-market', number: '01', category: 'LIVE TRADING', title: 'ETH Trading View', 
    description: 'Live ETH/USD price candlestick chart volume and market stats from Kraken', icon: FiActivity, featured: true },
  { id: 'etf-flow-section', number: '02', category: 'FUND ACTIVITY', title: 'Ethereum ETF Flows',
     description: 'Explore daily fund inflows and outflows across Ethereum spot ETFs', icon: FiRepeat },
  { id: 'spot-etf-section', number: '03', category: 'ETF MARKET', title: 'Spot ETF Data', 
    description: 'Browse spot Ethereum ETF market data issuers and performance', icon: FiBarChart2 },
  { id: 'etf-overview', number: '04', category: 'MARKET INSIGHTS', title: 'ETF Overview', 
    description: 'Compare key Ethereum ETF metrics in one place', icon: FiFileText },
  { id: 'top-exchanges', number: '05', category: 'GLOBAL MARKETS', title: 'Crypto Exchanges', 
    description: 'See leading exchanges ranked by reported trading volume', icon: FiGlobe },
].map((destination, index) => ({ ...destination, ...etfSectionLinks[index] })).concat({
  id: 'staking', href: '/staking', number: '06', category: 'UCBI EARN', title: 'UCBI Staking',
  description: 'Explore UCBI Earn staking and the dedicated Lagoon vault', icon: FiLayers,
});

function EthereumArtwork() {
  return (
    <svg className={styles.artwork} viewBox="0 0 440 180" fill="none" aria-hidden="true">
      <g className={styles.waves}>
        {Array.from({ length: 19 }, (_, i) => (
          <path key={i} d={`M0 ${145 + i * 2} C 120 ${140 + i * 2}, 185 ${15 + i * 3}, 305 ${22 + i * 3} S 420 ${60 + i * 3}, 450 ${35 + i * 3}`} />
        ))}
      </g>
      <g transform="translate(290 12)" className={styles.ethMark}>
        <path d="M40 0 5 63 40 83 75 63 40 0Z" fill="#126689" />
        <path d="M40 0v83L5 63 40 0Z" fill="#1689ab" />
        <path d="m5 63 35-15 35 15-35 20L5 63Z" fill="#42bbd5" />
        <path d="M40 48v35l35-20-35-15Z" fill="#087593" />
        <path d="m5 71 35 22 35-22-35 47L5 71Z" fill="#1484a3" />
        <path d="M40 93v25L5 71l35 22Z" fill="#35b4d1" />
        <path d="M40 0 5 63l35 20 35-20L40 0Zm0 0v83M5 63l35-15 35 15M5 71l35 22 35-22-35 47L5 71Zm35 22v25" stroke="#6ed9ed" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export default function EtfSectionChooser() {
  const router = useRouter();
  const dialogRef = useRef(null);
  const [isOpen, setIsOpen] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!etfSectionLinks.some((link) => link.id === id)) return;
    const frame = window.requestAnimationFrame(() => {
      setIsOpen(false);
      const target = document.getElementById(id);
      if (target) {
        window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88), behavior: 'auto' });
        setActiveSection(id);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialogRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
      if (event.key === 'Tab') {
        const buttons = [...(dialogRef.current?.querySelectorAll('button:not([disabled])') || [])];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const goToSection = (id) => {
    const destination = destinations.find((item) => item.id === id);
    if (destination?.href) {
      setIsNavOpen(false);
      setIsOpen(false);
      router.push(destination.href);
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: 'smooth' });
    setActiveSection(id);
    setIsNavOpen(false);
  };
  const chooseSection = (id) => {
    if (destinations.find((item) => item.id === id)?.href) {
      goToSection(id);
      return;
    }
    close();
    window.setTimeout(() => {
      goToSection(id);
    }, 120);
  };

  useEffect(() => {
    if (isOpen) return undefined;
    const targets = destinations
      .filter(({ href }) => !href)
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.1, 0.25, 0.5] });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [isOpen]);

  return isOpen ? (
    <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section ref={dialogRef} tabIndex={-1} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="etf-chooser-title" aria-describedby="etf-chooser-description">
        <header className={styles.dialog_header}>
          <EthereumArtwork />
          <button type="button" className={styles.close_button} onClick={close} aria-label="Close section chooser"><FiX /></button>
          <div className={styles.eyebrow}><strong>UCBI</strong><span /> ETHEREUM MARKET</div>
          <div className={styles.heading_row}>
            <h2 id="etf-chooser-title">What would you like to explore?</h2>
            <p id="etf-chooser-description">Choose a destination and we’ll take you straight there. You can explore the rest of the page anytime.</p>
          </div>
        </header>

        <div className={styles.dialog_body}>
          <div className={styles.destination_grid}>
            {destinations.map(({ id, number, category, title, description, icon: Icon }) => (
              <button type="button" key={id} className={styles.destination_card} onClick={() => chooseSection(id)}>
                <span className={styles.card_topline}>
                  <Icon className={styles.card_icon} aria-hidden="true" />
                  <span className={styles.card_category}>{category}</span>
                  <span className={styles.card_number}>{number}</span>
                </span>
                <span className={styles.card_title}>{title}</span>
                <span className={styles.card_description}>{description}</span>
                <span className={styles.card_action}>{id === 'staking' ? 'Explore UCBI Staking' : 'Go to section'} <FiArrowRight aria-hidden="true" /></span>
              </button>
            ))}
          </div>

          <div className={styles.dialog_footer}>
            <span>Live market data · ETF analytics · exchange insights</span>
            <button type="button" className={styles.browse_button} onClick={close}>Browse page from the top <FiArrowUp aria-hidden="true" /></button>
          </div>
        </div>
      </section>
    </div>
  ) : (
    <div className={styles.section_nav}>
      {isNavOpen && (
        <nav className={styles.section_menu} aria-label="ETF page sections">
          <span className={styles.menu_heading}>JUMP TO SECTION</span>
          {destinations.map((destination) => (
            <button
              type="button"
              key={destination.id}
              className={`${styles.menu_item} ${activeSection === destination.id ? styles.menu_item_active : ''}`}
              onClick={() => goToSection(destination.id)}
              aria-current={activeSection === destination.id ? 'location' : undefined}
            >
              <span className={styles.menu_number}>{destination.number}</span>
              <span>{destination.title}</span>
              <span className={styles.menu_arrow} aria-hidden="true">↗</span>
            </button>
          ))}
        </nav>
      )}
      <button
        type="button"
        className={styles.section_nav_toggle}
        onClick={() => setIsNavOpen((open) => !open)}
        aria-expanded={isNavOpen}
        aria-label={isNavOpen ? 'Close section navigation' : 'Open section navigation'}
      >
        <span className={styles.toggle_icon} aria-hidden="true">{isNavOpen ? '×' : '☷'}</span>
        <span>Sections</span>
        <span className={styles.toggle_chevron} aria-hidden="true">{isNavOpen ? '⌄' : '⌃'}</span>
      </button>
    </div>
  );
}
