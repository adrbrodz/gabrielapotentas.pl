const updateCategoryIndex = (category: any, value: number, setCategoriesCurrentIndex: Function, categoriesCurrentIndex: any) => {
    setCategoriesCurrentIndex({...categoriesCurrentIndex, [category.id]: categoriesCurrentIndex[category.id]+value})
  }

  export default updateCategoryIndex;