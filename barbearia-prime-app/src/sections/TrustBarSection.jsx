import styles from './TrustBarSection.module.css';

const items = [
  { value: '8+', label: 'Anos de experiência' },
  { value: '3.200+', label: 'Clientes atendidos' },
  { value: '4.9', label: 'Avaliação média ★' },
  { value: '100%', label: 'Satisfação garantida' },
];

export function TrustBarSection() {
  return (
    <section className={styles.bar} aria-label="Credenciais">
      <div className={styles.inner}>
        {items.map((item, i) => (
          <div key={i} className={styles.item}>
            <span className={styles.value}>{item.value}</span>
            <span className={styles.label}>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
