import React, { useState } from 'react';
import RecipeCard from './RecipeCard';
import RecipeDetails from './RecipeDetails';

const RecipeList = ({ recipes }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleClose = () => setSelectedIndex(null);

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {recipes.map((recipe, index) => (
        <RecipeCard
          key={recipe.idMeal}
          recipe={recipe}
          onClick={() => setSelectedIndex(index)}
        />
      ))}
      {selectedIndex !== null && (
        <RecipeDetails
          recipes={recipes}
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
          onClose={handleClose}
        />
      )}
    </div>
  );
};

export default RecipeList;
