import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDataCatalog } from '../../hooks/useDataCatalog';
import { useCookingHistory } from '../../hooks/useCookingHistory';
import CategoryCard from '../../components/catalog/CategoryCard/CategoryCard';
import DishCard from '../../components/catalog/DishCard/DishCard';
import BottomNav from '../../components/navigation/BottomNav/BottomNav';
import LoadingSpinner from '../../components/common/LoadingSpinner/LoadingSpinner';
import StorageService from '../../services/StorageService';
import DataService from '../../services/DataService';
import { ROUTES } from '../../constants/routes';
import styles from './HomeScreen.module.css';

export default function HomeScreen() {
  const navigate = useNavigate();
  const { categories, isLoading } = useDataCatalog({ countryId: 'peru' });
  const { sortedHistory } = useCookingHistory();

  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const savedProgress = StorageService.getCookingProgress();
  const [showResumeDialog, setShowResumeDialog] = useState(!!savedProgress);
  const [pendingResume, setPendingResume] = useState(savedProgress || null);

  const handleResumeYes = () => {
    if (pendingResume) {
      navigate(ROUTES.COOKING.replace(':dishId', pendingResume.dishId));
    }
  };

  const handleResumeNo = () => {
    StorageService.clearCookingProgress();
    setShowResumeDialog(false);
    setPendingResume(null);
  };

  const handleCategoryClick = (categoryId) => {
    navigate(ROUTES.CATEGORY.replace(':categoryId', categoryId));
  };

  const handleDishClick = (dishId) => {
    navigate(ROUTES.RECIPE.replace(':dishId', dishId));
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Filter dishes based on search query
  const searchResults = searchQuery.trim() ? DataService.searchDishes(searchQuery) : [];

  return (
    <div className={styles.container}>
      {/* Polished Mobile Menubar with dropdown toggle */}
      <header className={styles.menubar}>
        <div className={styles.menubarLeft}>
          <img src="/LogoCocina.webp" alt="Logo" className={styles.menubarLogo} />
          <h1 className={styles.menubarTitle}>Per&uacute; a la Olla</h1>
        </div>
        <button 
          className={styles.menuBtn} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Slide down Dropdown Menu */}
      {menuOpen && (
        <div className={styles.dropdownMenu}>
          <div className={styles.dropdownSection}>
            <span className={styles.dropdownSectionTitle}>Categorías</span>
            <div className={styles.dropdownLinks}>
              {categories.map(cat => (
                <button 
                  key={cat.categoryId}
                  onClick={() => {
                    handleCategoryClick(cat.categoryId);
                    setMenuOpen(false);
                  }}
                  className={styles.dropdownLink}
                >
                  <span className={styles.dropdownIcon}>{cat.categoryIcon}</span>
                  <span>{cat.categoryName}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className={styles.dropdownDivider} />
          
          <div className={styles.dropdownLinks}>
            <button 
              onClick={() => {
                navigate(ROUTES.FAVORITES);
                setMenuOpen(false);
              }}
              className={styles.dropdownLink}
            >
              <span className={styles.dropdownIcon}>❤️</span>
              <span>Favoritos</span>
            </button>

            {sortedHistory.length > 0 && (
              <button 
                onClick={() => {
                  handleDishClick(sortedHistory[0].dishId);
                  setMenuOpen(false);
                }}
                className={styles.dropdownLink}
              >
                <span className={styles.dropdownIcon}>🍳</span>
                <span>Última Receta ({sortedHistory[0].dishName})</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Floating Resume Cooking Dialog */}
      {showResumeDialog && pendingResume && (
        <div className={styles.resumeOverlay}>
          <div className={styles.resumeDialog}>
            <p className={styles.resumeText}>
              Tienes una receta en curso. &iquest;Quieres continuar cocinando?
            </p>
            <div className={styles.resumeActions}>
              <button onClick={handleResumeYes} className={styles.resumeYes}>
                Continuar
              </button>
              <button onClick={handleResumeNo} className={styles.resumeNo}>
                Empezar otra
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modern Search Bar */}
      <div className={styles.searchContainer}>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Busca platos o ingredientes..."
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

      {/* Main Content Area */}
      <main className={styles.mainContent}>
        {searchQuery.trim() ? (
          /* Search Results View */
          <section className={styles.resultsSection}>
            <h2 className={styles.sectionTitle}>
              Resultados para &quot;{searchQuery}&quot;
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
              <div className={styles.emptySearch}>
                <span className={styles.emptyIcon}>🍽️</span>
                <p>No encontramos platos con esa descripción.</p>
              </div>
            )}
          </section>
        ) : (
          /* Standard Categories and Cooked History View */
          <>
            {/* Categories Grid (2 Columns on Mobile) */}
            <section className={styles.categoriesSection}>
              <h2 className={styles.sectionTitle}>Categor&iacute;as</h2>
              <div className={styles.categoriesGrid}>
                {categories.map((category) => (
                  <CategoryCard
                    key={category.categoryId}
                    category={category}
                    onClick={() => handleCategoryClick(category.categoryId)}
                  />
                ))}
              </div>
            </section>

            {/* Cook History (Premium Horizontal Scroll for Mobile) */}
            {sortedHistory.length > 0 && (
              <section className={styles.historySection}>
                <h2 className={styles.sectionTitle}>Tus platos m&aacute;s cocinados</h2>
                <div className={styles.historyHorizontalList}>
                  {sortedHistory.slice(0, 5).map((dish) => (
                    <div key={dish.dishId} className={styles.historyItemWrapper}>
                      <DishCard
                        dish={dish}
                        onClick={() => handleDishClick(dish.dishId)}
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
