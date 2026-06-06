import { useNavigate, useParams } from 'react-router-dom';
import { useDataCatalog } from '../../hooks/useDataCatalog';
import DishCard from '../../components/catalog/DishCard/DishCard';
import BackButton from '../../components/navigation/BackButton/BackButton';
import LoadingSpinner from '../../components/common/LoadingSpinner/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { ROUTES } from '../../constants/routes';
import styles from './DishListScreen.module.css';

export default function DishListScreen() {
  const { categoryId, subcategoryId } = useParams();
  const navigate = useNavigate();
  const { dishes, isLoading } = useDataCatalog({
    countryId: 'peru',
    categoryId,
    subcategoryId
  });

  const handleDishClick = (dishId) => {
    navigate(ROUTES.RECIPE.replace(':dishId', dishId));
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className={styles.container}>
      <BackButton label="Subcategor&iacute;as" />

      {dishes.length === 0 ? (
        <EmptyState
          title="Sin platos"
          message="No hay platos disponibles en esta subcategor&iacute;a"
        />
      ) : (
        <div className={styles.dishesGrid}>
          {dishes.map((dish) => (
            <DishCard
              key={dish.dishId}
              dish={dish}
              onClick={() => handleDishClick(dish.dishId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
