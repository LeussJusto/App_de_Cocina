// src/components/navigation/BottomNav/BottomNav.jsx
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { ROUTES } from '../../../constants/routes';
import styles from './BottomNav.module.css';

function BottomNav() {
  return (
    <nav className={styles.nav}>
      <NavLink
        to={ROUTES.HOME}
        className={({ isActive }) => clsx(styles.item, isActive && styles.active)}
      >
        <span className={styles.icon} role="img" aria-label="inicio">🏠</span>
        <span>Inicio</span>
      </NavLink>
      
      <NavLink
        to={ROUTES.FAVORITES}
        className={({ isActive }) => clsx(styles.item, isActive && styles.active)}
      >
        <span className={styles.icon} role="img" aria-label="favoritos">❤️</span>
        <span>Favoritos</span>
      </NavLink>
    </nav>
  );
}

export default BottomNav;
