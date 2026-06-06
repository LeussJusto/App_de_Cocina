import { HashRouter, Routes, Route, useParams } from 'react-router-dom';
import { CookingProvider } from '../context/CookingContext';

import SplashScreen from '../screens/SplashScreen/SplashScreen';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import CategoryScreen from '../screens/CategoryScreen/CategoryScreen';
import DishListScreen from '../screens/DishListScreen/DishListScreen';
import RecipeScreen from '../screens/RecipeScreen/RecipeScreen';
import CookingScreen from '../screens/CookingScreen/CookingScreen';
import FavoritesScreen from '../screens/FavoritesScreen/FavoritesScreen';

function CookingRoute() {
  const { dishId } = useParams();
  return (
    <CookingProvider dishId={dishId}>
      <CookingScreen />
    </CookingProvider>
  );
}

export default function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/categoria/:categoryId" element={<CategoryScreen />} />
        <Route path="/platos/:categoryId/:subcategoryId" element={<DishListScreen />} />
        <Route path="/receta/:dishId" element={<RecipeScreen />} />
        <Route path="/cocinar/:dishId" element={<CookingRoute />} />
        <Route path="/favoritos" element={<FavoritesScreen />} />
      </Routes>
    </HashRouter>
  );
}
