"use client";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Search,
  SlidersHorizontal,
  XCircle,
  Loader2,
} from "lucide-react";
import ProductCard from "./components/ProductCard";
import FilterSidebar from "./components/FilterSidebar";


const API_URL = "https://dummyjson.com/products?limit=100";
const DEFAULT_PRICE_RANGE = { min: 0, max: 2000 };

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    selectedCategory: "all",
    priceRange: DEFAULT_PRICE_RANGE,
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setProducts(data.products || []);
       const uniqueCategories = Array.from(
  new Set(data.products.map((p: any) => String(p.category)))
).sort() as string[];

setCategories(uniqueCategories);
       
      } catch (err) {
        setError("Failed to fetch products.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;
    const { selectedCategory, priceRange } = filters;

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower)
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter(
      (p) => p.price >= priceRange.min && p.price <= priceRange.max
    );

    return result;
  }, [products, searchTerm, filters]);

  const clearAllFilters = useCallback(() => {
    setSearchTerm("");
    setFilters({ selectedCategory: "all", priceRange: DEFAULT_PRICE_RANGE });
  }, []);

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto mt-20 text-center bg-red-100 border-2 border-red-500 rounded-xl shadow-lg">
        <XCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-red-800">Error Loading Data</h2>
        <p className="text-red-700 mt-2">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100 font-sans">

  <header className="bg-white shadow-sm p-4 sticky top-0 z-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-indigo-600">
            Product Explorer
          </h1>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden p-2 text-indigo-600 bg-indigo-50 rounded-full hover:bg-indigo-100"
          >
            <SlidersHorizontal className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        {isSidebarOpen && (
          <div className="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden">
            <div className="fixed left-0 top-0 bottom-0 w-3/4 bg-gray-50 p-6 shadow-2xl overflow-y-auto">
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-800"
              >
                <XCircle className="w-6 h-6" />
              </button>
              <FilterSidebar
                categories={categories}
                filters={filters}
                setFilters={setFilters}
              />
            </div>
          </div>
        )}

        <div className="hidden md:block">
          <FilterSidebar
            categories={categories}
            filters={filters}
            setFilters={setFilters}
          />
        </div>

        <div className="flex-1">
          <div className="mb-8 p-4 bg-white rounded-xl shadow-lg border border-gray-200">
            <div className="relative flex items-center">
              <Search className="absolute left-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            {searchTerm && (
              <div className="mt-4 flex justify-between">
                <span className="text-sm text-gray-600">
                  Searching for “{searchTerm}”
                </span>
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center p-20 bg-white rounded-xl shadow-lg">
              <Loader2 className="w-8 h-8 mr-3 text-indigo-500 animate-spin" />
              <span className="text-xl font-medium text-gray-700">
                Loading Products...
              </span>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-700 mb-4">
                Displaying {filteredProducts.length} results
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
