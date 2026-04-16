import { differentials } from '../data/differentials';
import { SectionHeader } from '../components/ui/SectionHeader';
import { DiffIcon } from '../components/common/DiffIcon';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './DifferentialsSection.module.css';

export function DifferentialsSection() {
  const ref = useRevealOnScroll();

  return (
    <section className={styles.section} ref={ref} aria-label="Nossos diferenciais">
      <div className={styles.inner}>
        <div className="reveal">
          <SectionHeader
            label="Diferenciais"
            title={<>Por que escolher<br />a <em>Barbearia Prime</em></>}
            centered
          />
        </div>

        <div className={styles.grid}>
          {differentials.map((diff, i) => (
            <div key={diff.id} className={`${styles.card} reveal reveal-delay-${Math.min(i + 1, 5)}`}>
              <div className={styles.iconWrap}>
                <DiffIcon icon={diff.icon} />
              </div>
              <h3 className={styles.title}>{diff.title}</h3>
              <p className={styles.desc}>{diff.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
