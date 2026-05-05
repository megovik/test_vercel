import { useState, useEffect } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [votes, setVotes] = useState({ yes: 0, no: 0 });
  const [voted, setVoted] = useState(null);
  const [loading, setLoading] = useState(false);
  const [animating, setAnimating] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('userVote');
    if (stored) setVoted(stored);
    fetchVotes();
  }, []);

  async function fetchVotes() {
    const res = await fetch('/api/votes');
    const data = await res.json();
    setVotes(data);
  }

  async function castVote(choice) {
    if (voted || loading) return;
    setLoading(true);
    setAnimating(choice);

    const res = await fetch('/api/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ choice }),
    });

    const data = await res.json();
    setVotes(data);
    setVoted(choice);
    localStorage.setItem('userVote', choice);
    setLoading(false);

    setTimeout(() => setAnimating(null), 600);
  }

  const total = votes.yes + votes.no;
  const yesPct = total === 0 ? 50 : Math.round((votes.yes / total) * 100);
  const noPct = total === 0 ? 50 : 100 - yesPct;

  return (
    <>
      <Head>
        <title>Cast Your Vote</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <div className={styles.page}>
        <div className={styles.noise} />

        <main className={styles.main}>
          <div className={styles.badge}>LIVE POLL</div>

          <h1 className={styles.title}>
            Do you<br />
            <span className={styles.accent}>agree?</span>
          </h1>

          <p className={styles.subtitle}>
            One vote per person. Results update in real time.
          </p>

          <div className={styles.buttons}>
            <button
              className={`${styles.btn} ${styles.yes} ${voted === 'yes' ? styles.chosen : ''} ${animating === 'yes' ? styles.pulse : ''} ${voted && voted !== 'yes' ? styles.dimmed : ''}`}
              onClick={() => castVote('yes')}
              disabled={!!voted || loading}
            >
              <span className={styles.emoji}>✓</span>
              <span className={styles.label}>YES</span>
              {voted && <span className={styles.pct}>{yesPct}%</span>}
            </button>

            <button
              className={`${styles.btn} ${styles.no} ${voted === 'no' ? styles.chosen : ''} ${animating === 'no' ? styles.pulse : ''} ${voted && voted !== 'no' ? styles.dimmed : ''}`}
              onClick={() => castVote('no')}
              disabled={!!voted || loading}
            >
              <span className={styles.emoji}>✗</span>
              <span className={styles.label}>NO</span>
              {voted && <span className={styles.pct}>{noPct}%</span>}
            </button>
          </div>

          {voted && (
            <div className={styles.results}>
              <div className={styles.bar}>
                <div
                  className={styles.barYes}
                  style={{ width: `${yesPct}%` }}
                />
                <div
                  className={styles.barNo}
                  style={{ width: `${noPct}%` }}
                />
              </div>
              <div className={styles.counts}>
                <span className={styles.countYes}>
                  <strong>{votes.yes.toLocaleString()}</strong> yes
                </span>
                <span className={styles.totalVotes}>
                  {total.toLocaleString()} total votes
                </span>
                <span className={styles.countNo}>
                  no <strong>{votes.no.toLocaleString()}</strong>
                </span>
              </div>
              <p className={styles.thanks}>
                You voted <strong>{voted.toUpperCase()}</strong> — thanks!
              </p>
            </div>
          )}
        </main>

        <footer className={styles.footer}>
          Built with Next.js &amp; Vercel KV
        </footer>
      </div>
    </>
  );
}
