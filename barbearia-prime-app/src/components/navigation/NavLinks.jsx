import styles from './NavLinks.module.css';

const links = [
  { href: '#inicio', label: 'Início', section: 'inicio' },
  { href: '#sobre', label: 'Sobre', section: 'sobre' },
  { href: '#servicos', label: 'Serviços', section: 'servicos' },
  { href: '#galeria', label: 'Galeria', section: 'galeria' },
  { href: '#avaliacoes', label: 'Avaliações', section: 'avaliacoes' },
  { href: '#localizacao', label: 'Localização', section: 'localizacao' },
];

export function NavLinks({ activeSection, onClick }) {
  return (
    <ul className={styles.list}>
      {links.map(({ href, label, section }) => (
        <li key={section}>
          <a
            href={href}
            className={`${styles.link} ${activeSection === section ? styles.active : ''}`}
            onClick={onClick}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
