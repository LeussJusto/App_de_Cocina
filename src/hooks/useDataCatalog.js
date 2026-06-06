// src/hooks/useDataCatalog.js
import { useState, useEffect } from 'react';
import DataService from '../services/DataService';

export function useDataCatalog({ countryId = 'peru', categoryId, subcategoryId } = {}) {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setIsLoading(true);
      if (subcategoryId && categoryId) {
        const list = DataService.getDishes(countryId, categoryId, subcategoryId);
        setDishes(list);
      } else if (categoryId) {
        const list = DataService.getSubcategories(countryId, categoryId);
        setSubcategories(list);
      } else {
        const list = DataService.getCategories(countryId);
        setCategories(list);
      }
      setIsLoading(false);
    } catch (err) {
      console.error('Error in useDataCatalog:', err);
      setError(err);
      setIsLoading(false);
    }
  }, [countryId, categoryId, subcategoryId]);

  return { categories, subcategories, dishes, isLoading, error };
}
