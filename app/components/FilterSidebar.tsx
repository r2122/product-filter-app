"use client";
import React from "react";
import {
  SlidersHorizontal,
  ChevronRight,
  DollarSign,
  Tag,
} from "lucide-react";

const DEFAULT_PRICE_RANGE = { min: 0, max: 2000 };

const FilterSidebar = ({ categories, filters, setFilters }: any) => {
  const { selectedCategory, priceRange } = filters;

  const handleCategoryChange = (category: string) => {
    setFilters((prev: any) => ({ ...prev, selectedCategory: category }));
  };

  const handlePriceChange = (e: any) => {
    const value = Math.max(0, parseInt(e.target.value, 10) || 0);
    setFilters((prev: any) => ({
      ...prev,
      priceRange: { ...prev.priceRange, max: value },
    }));
  };

  return (
    <div className="md:w-64 bg-white p-6 rounded-xl shadow-lg md:sticky md:top-4 h-fit border border-gray-200">
      <h2 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center">
        <SlidersHorizontal className="w-5 h-5 mr-2 text-indigo-500" />
        Filters
      </h2>

      <div className="mb-8">
        <h3 className="text-md font-bold text-gray-700 mb-3 flex items-center">
          <Tag className="w-4 h-4 mr-2 text-indigo-500" />
          Categories
        </h3>
        <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {["all", ...categories].map((category) => (
            <li key={category}>
              <button
                onClick={() => handleCategoryChange(category)}
                className={`w-full text-left capitalize text-sm py-2 px-3 rounded-lg transition-colors duration-200 flex justify-between items-center ${
                  selectedCategory === category
                    ? "bg-indigo-600 text-white font-semibold shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category === "all"
                  ? "All Products"
                  : category.replace(/-/g, " ")}
                {selectedCategory === category && (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h3 className="text-md font-bold text-gray-700 mb-3 flex items-center">
          <DollarSign className="w-4 h-4 mr-2 text-indigo-500" />
          Max Price
        </h3>
        <input
          type="range"
          min={0}
          max={DEFAULT_PRICE_RANGE.max}
          step={50}
          value={priceRange.max}
          onChange={handlePriceChange}
          className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer"
        />
        <div className="mt-2 text-center text-lg font-extrabold text-indigo-600">
          Max: ${priceRange.max}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
