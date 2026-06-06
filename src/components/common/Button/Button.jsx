// src/components/common/Button/Button.jsx
import clsx from 'clsx';
import styles from './Button.module.css';

function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  fullWidth = false,
  className,
  type = 'button',
  ...props 
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        styles.btn,
        styles[variant],
        disabled && styles.disabled,
        fullWidth && styles.fullWidth,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
