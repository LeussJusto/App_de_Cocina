// src/components/common/Badge/Badge.jsx
import clsx from 'clsx';
import styles from './Badge.module.css';

function Badge({ children, variant = 'default', className }) {
  const normalizedVariant = variant.toLowerCase().replace(/\s+/g, '-');
  const variantClass = styles[normalizedVariant] || styles.default;

  return (
    <span className={clsx(styles.badge, variantClass, className)}>
      {children}
    </span>
  );
}

export default Badge;
