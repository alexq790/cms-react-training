import React from 'react';
import Image from 'next/image';
import styles from './Comic.module.css';
import Button from './Button';
import Detail from './Detail';

export type Creator = {
  resourceURI: string;
  name: string;
  role: string;
};

export type ComicType = {
  id: number;
  title: string;
  issueNumber: number;
  publishDate: string;
  creators: Creator[];
  thumbnail: string;
};

type Props = {
  comic: ComicType;
};

const Comic: React.FC<Props> = ({ comic }) => {
  const date = new Date(comic.publishDate);
  const thumb = toHttps(comic.thumbnail);

  return (
    <article className={styles.card}>
      <Image
        src={thumb}
        alt={comic.title}
        width={500}
        height={750}
        sizes="(max-width: 600px) 50vw, (max-width: 1200px) 33vw, 250px"
        style={{ width: '100%', height: 'auto' }}
        priority={false}
      />
      <div className={styles.content}>
        <h3 className={styles.title}>{comic.title}</h3>
        <div className={styles.meta}>
          <Detail label="Issue" value={comic.issueNumber} />{' '}
          <Detail
            label="Published"
            value={date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
          />
        </div>
        <div className={styles.creators}>
          {comic.creators.map((c, idx) => (
            <div key={c.resourceURI + idx} className={styles.creatorLine}>
              {c.role}: {c.name}
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <Button onClick={() => alert(`Added ${comic.title} to cart`)}>Add to Cart</Button>
          <Button variant="ghost" onClick={() => alert(`More details for #${comic.id}`)}>
            Details
          </Button>
        </div>
      </div>
    </article>
  );
};

function toHttps(url: string) {
  // Next/Image blocks http by default; convert known Marvel http thumbnails to https
  if (url.startsWith('http://')) return url.replace('http://', 'https://');
  return url;
}

export default Comic;