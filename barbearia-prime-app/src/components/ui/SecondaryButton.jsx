import styles from './SecondaryButton.module.css';

export function SecondaryButton({ href, onClick, children, className = '', ...props }) {
  const cls = `${styles.btn} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cls} {...props}>
      {children}
    </button>
  );
}
