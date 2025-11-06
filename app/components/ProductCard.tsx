"use client";
import React from "react";
import { Star } from "lucide-react";

const ProductCard = ({ product }: any) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
      <div className="h-40 bg-gray-50 relative overflow-hidden">
        <img
          src={product.thumbnail || "https://placehold.co/400x300/e0e0e0/555?text=No+Image"}
          alt={product.title}
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/400x300/e0e0e0/555?text=Image+Load+Fail";
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow-md">
          -{Math.round(product.discountPercentage)}%
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3
            className="text-lg font-bold text-gray-800 truncate mb-1"
            title={product.title}
          >
            {product.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-2">
            {product.description}
          </p>
        </div>
        <div className="mt-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-extrabold text-indigo-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="flex items-center text-yellow-500 text-sm font-medium">
              <Star className="w-4 h-4 mr-1 fill-yellow-500" />
              {product.rating.toFixed(1)}
            </span>
          </div>
          <div className="text-xs text-gray-400">
            <span className="font-medium">{product.brand}</span> | Stock:{" "}
            {product.stock}
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);
