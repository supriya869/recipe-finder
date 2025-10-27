import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RecipeDetails = ({ recipes, selectedIndex, setSelectedIndex, onClose }) => {
  const [details, setDetails] = useState(null);

  const currentRecipe = recipes[selectedIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top
    const fetchDetails = async () => {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${currentRecipe.idMeal}`
      );
      setDetails(res.data.meals[0]);
    };
    fetchDetails();
  }, [currentRecipe]);

  if (!details) return null;

  const handleNext = () => {
    if (selectedIndex < recipes.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  const handlePrev = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start overflow-auto z-50 pt-10">
      <div className="bg-white p-6 rounded-lg max-w-lg w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        >
          ✖
        </button>
        <h2 className="text-xl font-bold mb-2">{details.strMeal}</h2>
        <img
          src={details.strMealThumb}
          alt={details.strMeal}
          className="mb-2 rounded"
        />
        <p><strong>Category:</strong> {details.strCategory}</p>
        <p><strong>Area:</strong> {details.strArea}</p>
        <p className="mt-2">{details.strInstructions}</p>

        <div className="flex justify-between mt-4">
          <button
            onClick={handlePrev}
            disabled={selectedIndex === 0}
            className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={selectedIndex === recipes.length - 1}
            className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
