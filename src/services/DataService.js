// src/services/DataService.js
import catalogData from '../data/peru.json';

class DataService {
  constructor() {
    this.catalog = catalogData;
    this.dishIndex = {};
    this.buildIndex();
  }

  buildIndex() {
    if (!this.catalog || !this.catalog.categories) return;

    this.catalog.categories.forEach(category => {
      if (!category.subcategories) return;

      category.subcategories.forEach(subcategory => {
        if (!subcategory.dishes) return;

        subcategory.dishes.forEach(dish => {
          // Index dish with metadata about its category and subcategory
          this.dishIndex[dish.dishId] = {
            ...dish,
            categoryId: category.categoryId,
            categoryName: category.categoryName,
            subcategoryId: subcategory.subcategoryId,
            subcategoryName: subcategory.subcategoryName
          };
        });
      });
    });
  }

  getCountries() {
    return [
      {
        id: this.catalog.countryId,
        name: this.catalog.countryName,
        version: this.catalog.version
      }
    ];
  }

  getCategories(countryId = 'peru') {
    if (countryId !== this.catalog.countryId) return [];
    return this.catalog.categories.map(cat => ({
      categoryId: cat.categoryId,
      categoryName: cat.categoryName,
      categoryIcon: cat.categoryIcon,
      description: cat.description
    }));
  }

  getSubcategories(countryId = 'peru', categoryId) {
    if (countryId !== this.catalog.countryId) return [];
    const category = this.catalog.categories.find(cat => cat.categoryId === categoryId);
    if (!category || !category.subcategories) return [];
    
    return category.subcategories.map(sub => ({
      subcategoryId: sub.subcategoryId,
      subcategoryName: sub.subcategoryName,
      dishesCount: sub.dishes ? sub.dishes.length : 0
    }));
  }

  getDishes(countryId = 'peru', categoryId, subcategoryId) {
    if (countryId !== this.catalog.countryId) return [];
    const category = this.catalog.categories.find(cat => cat.categoryId === categoryId);
    if (!category || !category.subcategories) return [];

    const subcategory = category.subcategories.find(sub => sub.subcategoryId === subcategoryId);
    if (!subcategory || !subcategory.dishes) return [];

    return subcategory.dishes;
  }

  getDishById(dishId) {
    return this.dishIndex[dishId] || null;
  }

  searchDishes(query) {
    if (!query) return [];
    const lowerQuery = query.toLowerCase().trim();
    return Object.values(this.dishIndex).filter(dish => 
      dish.dishName.toLowerCase().includes(lowerQuery) ||
      dish.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
      dish.ingredients.some(ing => ing.name.toLowerCase().includes(lowerQuery))
    );
  }
}

export default new DataService();
