import { galleryImages } from '../data/gallery';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './GallerySection.module.css';

export function GallerySection() {
  const ref = useRevealOnScroll(0.05);

  return (
    <section id="galeria" className={styles.section} ref={ref} aria-label="Galeria">
      <div className={styles.inner}>
        <div className="reveal">
          <SectionHeader
            label="Galeria"
            title={<>Precisão em<br /><em>cada detalhe</em></>}
            subtitle="Trabalhos realizados com técnica, cuidado e atenção absoluta ao acabamento."
          />
        </div>

        <div className={`${styles.grid} reveal reveal-delay-2`}>
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className={`${styles.item} ${styles[img.size]}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={styles.img}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.overlay} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
