import styles from './PrimaryButton.module.css';

export function PrimaryButton({ href, onClick, children, className = '', ...props }) {
  const cls = `${styles.btn} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>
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
