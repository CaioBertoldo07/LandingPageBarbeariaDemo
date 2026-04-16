import { SectionHeader } from '../components/ui/SectionHeader';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './ProcessSection.module.css';

const steps = [
  {
    number: '01',
    title: 'Clique no WhatsApp',
    desc: 'Acesse o botão de agendamento e inicie a conversa com a equipe Barbearia Prime.',
  },
  {
    number: '02',
    title: 'Escolha o serviço',
    desc: 'Selecione o serviço ideal e o horário que melhor se encaixa na sua rotina.',
  },
  {
    number: '03',
    title: 'Confirme o horário',
    desc: 'Receba a confirmação do agendamento e a garantia de atendimento no horário marcado.',
  },
  {
    number: '04',
    title: 'Viva a experiência',
    desc: 'Compareça e desfrute de um atendimento premium do início ao acabamento final.',
  },
];

export function ProcessSection() {
  const ref = useRevealOnScroll();

  return (
    <section className={styles.section} ref={ref} aria-label="Como agendar">
      <div className={styles.inner}>
        <div className="reveal">
          <SectionHeader
            label="Como funciona"
            title={<>Agendar é<br /><em>simples assim</em></>}
            centered
          />
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={i} className={`${styles.step} reveal reveal-delay-${i + 1}`}>
              <div className={styles.stepNumber} aria-hidden="true">{step.number}</div>
              <div className={styles.stepConnector} aria-hidden="true" />
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
