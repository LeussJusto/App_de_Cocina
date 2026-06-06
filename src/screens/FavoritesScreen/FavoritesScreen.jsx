import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';
import DataService from '../../services/DataService';
import DishCard from '../../components/catalog/DishCard/DishCard';
import BottomNav from '../../components/navigation/BottomNav/BottomNav';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { ROUTES } from '../../constants/routes';
import styles from './FavoritesScreen.module.css';

export default function FavoritesScreen() {
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  const favoriteDishes = useMemo(() => {
    return favorites
      .map((dishId) => DataService.getDishById(dishId))
      .filter((dish) => dish !== null);
  }, [favorites]);

  const handleDishClick = (dishId) => {
    navigate(ROUTES.RECIPE.replace(':dishId', dishId));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Mis Favoritos</h1>
      </header>

      {favoriteDishes.length === 0 ? (
        <EmptyState
          icon="❤️"
          title="Sin favoritos a&uacute;n"
          message="Toca el coraz&oacute;n en cualquier receta para guardarla aqu&iacute;"
        />
      ) : (
        <div className={styles.dishesGrid}>
          {favoriteDishes.map((dish) => (
            <DishCard
              key={dish.dishId}
              dish={dish}
              onClick={() => handleDishClick(dish.dishId)}
            />
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
