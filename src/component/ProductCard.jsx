import React, { useState } from "react";

function ProductCard({ product, onViewDetails, onAddToCart }) {

  const [favorite, setFavorite] = useState(false);

  return (

    <div className="bg-white border border-gray-200 rounded-md overflow-hidden">

      {/* Product Image */}

      <div className="relative">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover"
        />

        {/* New Arrivals Label */}

        {product.isNew &&(
        <span className="absolute top-3 left-0 bg-white px-3 py-2 text-sm">
          New Arrivals
        </span>
        )}

        {/* Favourite Icon */}

        <button
          onClick={() => setFavorite(!favorite)}
          className="absolute top-3 right-3 text-2xl"
        >
          {favorite ? "♥" : "♡"}
        </button>

        {/* View Details Button */}

        <button
          onClick={() => onViewDetails(product)}
          className="absolute bottom-3 left-3 right-3 bg-white py-3 hover:bg-[#849078] hover:text-white"
        >
          View Details
        </button>

      </div>


      {/* Product Information */}

      <div className="p-4">

        <h3 className="text-base font-medium">
          {product.name}
        </h3>

        {/* Price */}

        <div className="flex items-center gap-2 mt-3 flex-wrap">

          <span className="text-gray-400 line-through">
            ₹{product.originalPrice}
          </span>

          <span className="font-semibold">
            ₹{product.price}
          </span>

          <span className="text-red-600 font-semibold">
            {product.discount}% OFF
          </span>

        </div>

        {/* Add to Cart */}

        <button
          onClick={() => onAddToCart(product)}
          className="w-full mt-4 bg-[#849078] text-white py-2 hover:bg-[#707C65]"
        >
          Add to Cart
        </button>

      </div>

    </div>

  );
}

export default ProductCard;

