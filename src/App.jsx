import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import axios from "axios";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async (ingredient) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      setRecipes(res.data.meals || []);
    } catch (error) {
      console.error(error);
      setRecipes([]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-white shadow-md py-12 flex justify-center">
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-800 text-center">
          Recipe Finder
        </h1>
      </header>

      {/* Hero / Search Section */}
      {/* Hero / Search Section */}
<section className="w-full flex flex-col items-center px-4 py-20">
  <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-4">
    Discover Delicious Recipes
  </h2>
  <p className="text-gray-600 text-center mb-8 max-w-xl">
    Search by ingredient and find the perfect meal to cook today!
  </p>
  <SearchBar onSearch={searchRecipes} />
</section>

      {/* Recipe Results */}
      <section className="p-6 w-full max-w-6xl">
        {loading ? (
          <p className="text-center text-gray-500 mt-10">Loading...</p>
        ) : recipes.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No recipes to display. Try searching an ingredient!
          </p>
        ) : (
          <RecipeList recipes={recipes} />
        )}
      </section>
    </div>
  );
}

export default App;
