import sobreImg from '../assets/images/sobre-barbearia-prime.png';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './AboutSection.module.css';

const microDiffs = [
  { label: 'Especialistas certificados', desc: 'Técnica e estilo de excelência' },
  { label: 'Ambiente exclusivo', desc: 'Sofisticado, confortável e reservado' },
  { label: 'Ritual completo', desc: 'Do corte ao acabamento final' },
];

export function AboutSection() {
  const ref = useRevealOnScroll();

  return (
    <section id="sobre" className={styles.section} ref={ref} aria-label="Sobre a Barbearia Prime">
      <div className={styles.inner}>
        <div className={`${styles.imageCol} reveal`}>
          <div className={styles.imageWrap}>
            <img
              src={sobreImg}
              alt="Interior sofisticado da Barbearia Prime"
              className={styles.img}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.imageBorder} aria-hidden="true" />
          </div>
          <div className={styles.floatingBadge} aria-hidden="true">
            <span className={styles.floatingValue}>Prime</span>
            <span className={styles.floatingLabel}>desde 2016</span>
          </div>
        </div>

        <div className={`${styles.textCol} reveal reveal-delay-2`}>
          <SectionHeader
            label="Sobre nós"
            title={<>A arte do<br /><em>cuidado masculino</em></>}
            subtitle="Na Barbearia Prime, tradição e modernidade se encontram em um ambiente pensado para homens que valorizam presença, cuidado e estilo. Cada atendimento é feito com atenção aos detalhes, do corte ao acabamento."
          />

          <p className={`${styles.body} reveal reveal-delay-3`}>
            Não vendemos apenas corte. Vendemos presença, cuidado e estilo. Nossa filosofia é simples: cada cliente merece uma experiência personalizada, com técnica apurada e um ambiente à altura do seu padrão.
          </p>

          <div className={`${styles.diffs} reveal reveal-delay-4`}>
            {microDiffs.map((d, i) => (
              <div key={i} className={styles.diff}>
                <span className={styles.diffMark}>—</span>
                <div>
                  <p className={styles.diffLabel}>{d.label}</p>
                  <p className={styles.diffDesc}>{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
