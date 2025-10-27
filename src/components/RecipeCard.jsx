import React from 'react';

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl"
      onClick={onClick}
    >
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-48 object-cover" />
      <div className="p-2 text-center font-semibold">{recipe.strMeal}</div>
    </div>
  );
};

export default RecipeCard;
