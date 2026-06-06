import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import StorageService from '../../services/StorageService';
import { ROUTES } from '../../constants/routes';
import styles from './SplashScreen.module.css';

export default function SplashScreen() {
  const navigate = useNavigate();
  const pendingResumeRef = useRef(StorageService.getCookingProgress());

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(ROUTES.HOME, {
        state: pendingResumeRef.current
          ? { pendingResume: pendingResumeRef.current }
          : undefined
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>
        <img
          src="/LogoCocina.webp"
          alt="Cocina Peruana Logo"
          className={styles.logoImg}
        />
        <h1 className={styles.title}>Cocina Peruana</h1>
        <p className={styles.subtitle}>Sabores tradicionales</p>
      </div>
      <div className={styles.loader}>
        <div className={styles.loaderBar}></div>
      </div>
    </div>
  );
}
