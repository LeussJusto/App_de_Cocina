import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDataCatalog } from '../../hooks/useDataCatalog';
import BackButton from '../../components/navigation/BackButton/BackButton';
import SubcategoryList from '../../components/catalog/SubcategoryList/SubcategoryList';
import DishCard from '../../components/catalog/DishCard/DishCard';
import LoadingSpinner from '../../components/common/LoadingSpinner/LoadingSpinner';
import { ROUTES } from '../../constants/routes';
import DataService from '../../services/DataService';
import styles from './CategoryScreen.module.css';

export default function CategoryScreen() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { subcategories, isLoading } = useDataCatalog({ countryId: 'peru', categoryId });
  const [searchQuery, setSearchQuery] = useState('');

  const allCategories = DataService.getCategories('peru');
  const currentCategory = allCategories.find((c) => c.categoryId === categoryId);

  const handleSubcategorySelect = (subcategoryId) => {
    navigate(
      ROUTES.DISH_LIST.replace(':categoryId', categoryId).replace(
        ':subcategoryId',
        subcategoryId
      )
    );
  };

  const handleDishClick = (dishId) => {
    navigate(ROUTES.RECIPE.replace(':dishId', dishId));
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Filter searched dishes to match this specific category
  const searchResults = searchQuery.trim()
    ? DataService.searchDishes(searchQuery).filter((dish) => dish.categoryId === categoryId)
    : [];

  return (
    <div className={styles.container}>
      <BackButton label="Categor&iacute;as" />

      {currentCategory && (
        <header className={styles.header}>
          <span className={styles.icon}>{currentCategory.categoryIcon}</span>
          <h1 className={styles.title}>{currentCategory.categoryName}</h1>
          <p className={styles.description}>{currentCategory.description}</p>
        </header>
      )}

      {/* Search bar inside CategoryScreen */}
      <div className={styles.searchContainer}>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder={`Busca en ${currentCategory?.categoryName || 'esta categoría'}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className={styles.clearSearchBtn}>
              ✕
            </button>
          )}
        </div>
      </div>

      <div className={styles.content}>
        {searchQuery.trim() ? (
          /* Search Results */
          <div className={styles.resultsSection}>
            <h2 className={styles.resultsTitle}>
              Platos encontrados ({searchResults.length})
            </h2>
            {searchResults.length > 0 ? (
              <div className={styles.resultsGrid}>
                {searchResults.map((dish) => (
                  <DishCard
                    key={dish.dishId}
                    dish={dish}
                    onClick={() => handleDishClick(dish.dishId)}
                  />
                ))}
              </div>
            ) : (
              <div className={styles.emptyResults}>
                <span className={styles.emptyIcon}>🍽️</span>
                <p>No se encontraron platos en esta categoría.</p>
              </div>
            )}
          </div>
        ) : (
          /* Normal Subcategories List */
          <SubcategoryList
            subcategories={subcategories}
            onSelect={handleSubcategorySelect}
          />
        )}
      </div>
    </div>
  );
}
