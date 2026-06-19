import { useEffect, useState } from 'react';
import { Shimmer, ShimmerProvider } from '@fly4react/shimmer';
import { TransactionList } from './components/TransactionList';
import { UserCard } from './components/UserCard';
import styles from './App.module.css';

const MOCK_USER = {
  name: 'John Doe',
  role: 'Software Engineer',
  avatar: 'https://i.pravatar.cc/150?img=11',
};

const REAL_USER = {
  name: 'Jane Smith',
  role: 'Product Designer',
  avatar: 'https://i.pravatar.cc/150?img=5',
};

const MOCK_TRANSACTIONS = Array.from({ length: 5 }, (_, index) => ({
  id: `mock-${index}`,
  description: 'Loading transaction...',
  amount: '$0.00',
  date: '2026-01-01',
}));

const REAL_TRANSACTIONS = Array.from({ length: 5 }, (_, index) => ({
  id: `real-${index}`,
  description: `Payment to vendor #${index + 1}`,
  amount: `$${(Math.random() * 100).toFixed(2)}`,
  date: '2026-06-19',
}));

const LIGHT_SHIMMER = {
  backgroundColor: '#e5e7eb',
  shimmerColor: 'rgba(255, 255, 255, 0.6)',
};

const DARK_SHIMMER = {
  backgroundColor: '#374151',
  shimmerColor: 'rgba(255, 255, 255, 0.15)',
};

export function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [duration, setDuration] = useState(1.5);
  const [fallbackBorderRadius, setFallbackBorderRadius] = useState(4);
  const [globalBackgroundColor, setGlobalBackgroundColor] = useState(LIGHT_SHIMMER.backgroundColor);
  const [globalShimmerColor, setGlobalShimmerColor] = useState(LIGHT_SHIMMER.shimmerColor);

  useEffect(() => {
    const colors = darkMode ? DARK_SHIMMER : LIGHT_SHIMMER;
    setGlobalBackgroundColor(colors.backgroundColor);
    setGlobalShimmerColor(colors.shimmerColor);
  }, [darkMode]);

  return (
    <ShimmerProvider
      config={{
        backgroundColor: globalBackgroundColor,
        shimmerColor: globalShimmerColor,
        duration,
        fallbackBorderRadius,
      }}
    >
      <div className={`${styles.app} ${darkMode ? styles.dark : ''}`}>
        <h1 className={styles.title}>@fly4react/shimmer demo</h1>

        <section className={styles.controls}>
          <h2>Controls</h2>

          <label className={styles.field}>
            <input
              type="checkbox"
              checked={loading}
              onChange={(event) => setLoading(event.target.checked)}
            />
            Loading
          </label>

          <label className={styles.field}>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(event) => setDarkMode(event.target.checked)}
            />
            Dark mode
          </label>

          <div className={styles.field}>
            <label htmlFor="duration">Duration: {duration}s</label>
            <input
              id="duration"
              type="range"
              min={0.5}
              max={3}
              step={0.1}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="radius">Fallback radius: {fallbackBorderRadius}px</label>
            <input
              id="radius"
              type="range"
              min={0}
              max={16}
              step={1}
              value={fallbackBorderRadius}
              onChange={(event) => setFallbackBorderRadius(Number(event.target.value))}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="bgColor">Global background color</label>
            <input
              id="bgColor"
              type="text"
              value={globalBackgroundColor}
              onChange={(event) => setGlobalBackgroundColor(event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="waveColor">Global shimmer color</label>
            <input
              id="waveColor"
              type="text"
              value={globalShimmerColor}
              onChange={(event) => setGlobalShimmerColor(event.target.value)}
            />
          </div>
        </section>

        <section className={styles.section}>
          <h2>User Card</h2>
          <Shimmer loading={loading} templateProps={{ user: MOCK_USER }}>
            <UserCard user={REAL_USER} />
          </Shimmer>
        </section>

        <section className={styles.section}>
          <h2>Transaction List</h2>
          <Shimmer loading={loading} templateProps={{ transactions: MOCK_TRANSACTIONS }}>
            <TransactionList transactions={REAL_TRANSACTIONS} />
          </Shimmer>
        </section>
      </div>
    </ShimmerProvider>
  );
}
