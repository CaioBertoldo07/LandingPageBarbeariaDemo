import styles from './ServiceCard.module.css';
import { ServiceIcon } from '../common/ServiceIcon';

export function ServiceCard({ service }) {
  const { title, description, duration, priceLabel, highlight } = service;

  return (
    <article className={`${styles.card} ${highlight ? styles.highlight : ''}`}>
      {highlight && <span className={styles.badge}>Mais Popular</span>}
      <div className={styles.iconWrap}>
        <ServiceIcon icon={service.icon} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.meta}>
        <span className={styles.duration}>{duration}</span>
        <span className={styles.price}>{priceLabel}</span>
      </div>
    </article>
  );
}
