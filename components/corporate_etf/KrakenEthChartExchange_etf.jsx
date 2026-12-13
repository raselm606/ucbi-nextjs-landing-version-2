'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { MarketChart } from '../sections/EthChartExchange/EthChartExchange';
import styles from './KrakenEthChartExchange_etf.module.css';

const RANGES = ['1H', '24H', '7D', '30D', '90D', '1Y'];
const number = (value, digits = 2) => Number.isFinite(value)
  ? value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
  : '—';
const usd = (value) => Number.isFinite(value)
  ? `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  : '—';
const compact = (value) => Number.isFinite(value)
  ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 }).format(value)
  : '—';

export default function KrakenEthChartExchange_etf() {
  const [range, setRange] = useState('24H');
  const [chartType, setChartType] = useState('candles');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const marketCardRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const loadMarket = useCallback(async (signal) => {
    try {
      const response = await fetch(`/api/kraken-eth-market?range=${range}`, { signal, cache: 'no-store' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Kraken market data is unavailable');
      setData(result);
      setError('');
    } catch (fetchError) {
      if (fetchError.name !== 'AbortError') setError(fetchError.message || 'Kraken market data is unavailable');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    loadMarket(controller.signal);
    const refreshId = window.setInterval(() => loadMarket(controller.signal), 30_000);
    return () => {
      controller.abort();
      window.clearInterval(refreshId);
    };
  }, [loadMarket]);

  useEffect(() => {
    const syncFullscreenState = () => setIsFullscreen(document.fullscreenElement === marketCardRef.current);
    document.addEventListener('fullscreenchange', syncFullscreenState);
    return () => document.removeEventListener('fullscreenchange', syncFullscreenState);
  }, []);

  const toggleFullscreen = async () => {
    const marketCard = marketCardRef.current;
    if (!marketCard) return;

    try {
      if (document.fullscreenElement === marketCard) await document.exitFullscreen();
      else if (!document.fullscreenElement && marketCard.requestFullscreen) await marketCard.requestFullscreen();
    } catch {
      setIsFullscreen(false);
    }
  };

  const ticker = data?.ticker;
  const positive = (ticker?.changePercent ?? 0) >= 0;
  const candles = data?.candles ?? [];
  const firstOpen = candles[0]?.open;
  const lastClose = candles.at(-1)?.close;
  const rangeChange = firstOpen && lastClose ? ((lastClose - firstOpen) / firstOpen) * 100 : null;

  return (
    <section className={styles.market_section} id="kraken-ethereum-market">
      <div className={styles.section_inner}>
        <div className="row align-items-start g-4">
          <div className="col-lg-4">
            <span className={styles.sub_title}>KRAKEN ETHEREUM MARKET</span>
            <h2 className={styles.section_title}>Ethereum <span className={styles.cyan_text}>Price Chart</span></h2>
            <p className={styles.section_description}>Monitor real time ETH/USD pricing and trading activity using Kraken market data</p>
            <div className={styles.header_note}>
              <span>KRAKEN SPOT MARKET</span><span>ETH / USD · LIVE PRICING</span><span>UPDATED EVERY 30 SECONDS</span>
            </div>
          </div>
          <div className="col-lg-8">
        <div ref={marketCardRef} className={`${styles.market_card} ${isFullscreen ? styles.market_card_fullscreen : ''}`}>
          <div className={styles.market_topline}>
            <div className={styles.asset_identity}>
              <span className={styles.eth_badge} aria-hidden="true">
                <svg viewBox="0 0 32 32" focusable="false">
                  <path d="M16 2.5 7.3 16.7 16 21.8l8.7-5.1L16 2.5Zm0 27 8.7-11.2L16 23.4l-8.7-5.1L16 29.5Z" fill="currentColor" />
                  <path d="m16 2.5-8.7 14.2L16 12.8V2.5Zm0 20.9v6.1l8.7-11.2-8.7 5.1Z" fill="currentColor" opacity=".62" />
                </svg>
              </span>
              <span><strong>Ethereum</strong><small>ETH / USD · Kraken spot</small></span>
            </div>
            <div className={styles.topline_actions}>
              <span className={styles.live_status}><i /> LIVE MARKET</span>
              <button className={styles.fullscreen_button} type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen chart' : 'View chart fullscreen'} aria-pressed={isFullscreen} title={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}>
                {isFullscreen ? <FiMinimize2 aria-hidden="true" /> : <FiMaximize2 aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className={styles.price_summary}>
            <div className={styles.current_price}>{loading && !ticker ? 'Loading…' : usd(ticker?.price)}</div>
            <div className={`${styles.change_badge} ${positive ? styles.positive : styles.negative}`}>
              {positive ? '▲' : '▼'} {number(Math.abs(ticker?.changePercent ?? 0), 2)}% <span>today</span>
            </div>
            <span className={styles.price_conversion}>{ticker ? `≈ ${number(ticker.price, 6)} USD` : 'ETH priced directly in USD'}</span>
            {ticker && <span className={styles.range_change}>Selected range {rangeChange >= 0 ? '+' : ''}{number(rangeChange, 2)}%</span>}
          </div>

          <div className={styles.stats_strip}>
            <div><span>24H HIGH</span><strong>{usd(ticker?.high)}</strong></div>
            <div><span>24H LOW</span><strong>{usd(ticker?.low)}</strong></div>
            <div><span>24H VOLUME</span><strong>{compact(ticker?.volumeEth)} ETH</strong><small>{usd(ticker?.volumeUsd)}</small></div>
            <div><span>ETH / BTC</span><strong>{ticker ? number(ticker.ethBtc, 6) : '—'} XBT</strong></div>
            <div><span>BEST BID / ASK</span><strong>{ticker ? `${number(ticker.bid, 2)} / ${number(ticker.ask, 2)}` : '—'}</strong></div>
            <div><span>24H TRADES</span><strong>{ticker ? compact(ticker.trades) : '—'}</strong></div>
          </div>

          <div className={styles.chart_toolbar}>
            <div className={styles.range_controls} aria-label="Chart time range">
              {RANGES.map((item) => <button key={item} type="button" onClick={() => setRange(item)} className={range === item ? styles.range_active : ''} aria-pressed={range === item}>{item}</button>)}
            </div>
          </div>

          {error && !data ? <div className={`${styles.chart_message} ${styles.chart_message_compact}`}>{error}</div> : candles.length ? <MarketChart key={range} candles={candles} range={range} chartType={chartType} onChartTypeChange={setChartType} inlineChartControls interactive compact /> : <div className={`${styles.chart_message} ${styles.chart_message_compact}`}>Loading Kraken Ethereum price history…</div>}
          {error && data && <p className={styles.stale_notice}>Showing last available prices. Refresh failed: {error}</p>}
          <div className={styles.market_footer}>
            <span>Data: Kraken · ETH/USD spot market · Updates every 30 seconds</span>
            <span>{data?.updatedAt ? `Updated ${new Date(data.updatedAt).toLocaleTimeString('en-US', { timeZone: 'UTC', hour: '2-digit', minute: '2-digit' })} UTC` : 'Waiting for market data'}</span>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}
