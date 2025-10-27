import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [ingredient, setIngredient] = useState("");

  const handleSearch = () => {
    if (ingredient.trim() !== "") {
      onSearch(ingredient);
    }
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="flex justify-center max-w-md mx-auto">
      <input
        type="text"
        className="flex-grow border border-gray-300 rounded-l-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="e.g., chicken, tomato, rice"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        onKeyDown={handleEnter}
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-6 py-3 rounded-r-md hover:bg-blue-700 transition-colors"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
