import styles from './TestimonialCard.module.css';

export function TestimonialCard({ testimonial }) {
  const { name, role, text, rating, initials } = testimonial;

  return (
    <article className={styles.card}>
      <div className={styles.stars} aria-label={`${rating} estrelas de 5`}>
        {Array.from({ length: rating }, (_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--color-gold)" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
      </div>
      <blockquote className={styles.text}>"{text}"</blockquote>
      <div className={styles.author}>
        <div className={styles.avatar} aria-hidden="true">{initials}</div>
        <div>
          <p className={styles.name}>{name}</p>
          <p className={styles.role}>{role}</p>
        </div>
      </div>
    </article>
  );
}
