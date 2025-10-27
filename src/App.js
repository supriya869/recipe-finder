import React, { useState } from "react";
import Header from "./components/Header";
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
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="text-center  px-4">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Discover Delicious Recipes
        </h1>
        <p className="text-gray-600 mb-8">
          Enter an ingredient and find meals you can cook today!
        </p>
        <SearchBar onSearch={searchRecipes} />
      </section>

      <section className="p-6">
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
