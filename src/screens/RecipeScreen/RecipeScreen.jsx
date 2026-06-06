import { useParams, useNavigate } from 'react-router-dom';
import DataService from '../../services/DataService';
import RecipeHeader from '../../components/recipe/RecipeHeader/RecipeHeader';
import IngredientList from '../../components/recipe/IngredientList/IngredientList';
import StepList from '../../components/recipe/StepList/StepList';
import EnterCookingButton from '../../components/recipe/EnterCookingButton/EnterCookingButton';
import BackButton from '../../components/navigation/BackButton/BackButton';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { ROUTES } from '../../constants/routes';
import styles from './RecipeScreen.module.css';

export default function RecipeScreen() {
  const { dishId } = useParams();
  const navigate = useNavigate();
  const dish = DataService.getDishById(dishId);

  if (!dish) {
    return (
      <div className={styles.container}>
        <BackButton />
        <EmptyState
          title="Receta no encontrada"
          message="No se pudo cargar la receta seleccionada"
        />
      </div>
    );
  }

  const handleEnterCooking = () => {
    navigate(ROUTES.COOKING.replace(':dishId', dishId));
  };

  return (
    <div className={styles.container}>
      <BackButton />
      <RecipeHeader dish={dish} />
      <IngredientList ingredients={dish.ingredients} />
      <StepList steps={dish.steps} />
      <EnterCookingButton onClick={handleEnterCooking} />
    </div>
  );
}
