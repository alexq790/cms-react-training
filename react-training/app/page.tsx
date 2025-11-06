import styles from './index.module.css';
import ComicClient from './components/Comic/ComicClient';
import { comics } from '../data/comics';

export default function HomePage() {
  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 16,
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Marvel Comics</h1>
      <section style={gridStyle}>
        {comics.map((c) => (
          <ComicClient key={c.id} comic={c} />
        ))}
      </section>
    </main>
  );
}