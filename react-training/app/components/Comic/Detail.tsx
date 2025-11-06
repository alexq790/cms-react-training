import React from 'react';
import styles from './Detail.module.css';

type DetailProps = {
  label: string;
  value: React.ReactNode;
};

const Detail: React.FC<DetailProps> = ({ label, value }) => {
  return (
    <span className={styles.detail}>
      <strong>{label}:</strong> {value}
    </span>
  );
};

export default Detail;