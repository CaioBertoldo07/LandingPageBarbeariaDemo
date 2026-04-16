import { contact } from '../data/contact';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { getWhatsAppLink } from '../utils/whatsapp';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './LocationSection.module.css';

export function LocationSection() {
  const ref = useRevealOnScroll();

  return (
    <section id="localizacao" className={styles.section} ref={ref} aria-label="Localização e horários">
      <div className={styles.inner}>
        <div className={`${styles.info} reveal`}>
          <SectionHeader
            label="Localização"
            title={<>Venha nos<br /><em>visitar</em></>}
            subtitle="Estamos em uma região de fácil acesso, com ambiente preparado para receber você com conforto, pontualidade e atendimento diferenciado."
          />

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className={styles.detailLabel}>Endereço</p>
                <p className={styles.detailValue}>{contact.address}</p>
                <p className={styles.detailSub}>{contact.neighborhood}</p>
                <p className={styles.detailSub}>{contact.cep}</p>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <p className={styles.detailLabel}>Horários</p>
                {contact.hours.map((h, i) => (
                  <div key={i} className={styles.hourRow}>
                    <span className={styles.hourDays}>{h.days}</span>
                    <span className={styles.hourTime}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.detailIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.4 6.4l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div>
                <p className={styles.detailLabel}>Contato</p>
                <p className={styles.detailValue}>{contact.phone}</p>
                <p className={styles.detailSub}>{contact.instagram}</p>
              </div>
            </div>
          </div>

          <PrimaryButton
            href={getWhatsAppLink()}
            className={styles.cta}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Agendar pelo WhatsApp
          </PrimaryButton>
        </div>

        <div className={`${styles.mapCol} reveal reveal-delay-2`}>
          <div className={styles.mapWrap}>
            <div className={styles.mapPlaceholder} aria-label="Mapa de localização">
              <div className={styles.mapDecor} aria-hidden="true">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <p className={styles.mapAddr}>{contact.address}</p>
              <p className={styles.mapNeigh}>{contact.neighborhood}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address + ', ' + contact.neighborhood)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                Ver no Google Maps
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
