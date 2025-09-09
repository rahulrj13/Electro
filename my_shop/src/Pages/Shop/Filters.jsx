
import React from "react";

const Filters = ({ selectedCategory, setSelectedCategory, maxPrice, setMaxPrice }) => {
  return (
    <aside className="col-span-1 bg-gray-100 p-4 rounded-lg">
      <h3 className="font-bold mb-3">Filters</h3>

      <label className="block mb-2 font-medium">Category</label>
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      >
        <option value="all">All</option>
        <option value="smartphone">Smartphones</option>
        <option value="earbuds">Earbuds</option>
      </select>

      {/* Price Filter */}
      <label className="block mb-2 font-medium">Max Price</label>
      <input
        type="range"
        min="1000"
        max="100000"
        step="1000"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        className="w-full"
      />
      <p className="text-sm text-gray-600">Up to ₹{maxPrice}</p>
    </aside>
  );
};

export default Filters;
