import React, { useState, useEffect } from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("wishlist")
    ) || [];

    setWishlist(savedWishlist);
  }, []);

  return (
    <div className="bg-[#F7F5F0] min-h-screen text-[#3B3935]">

      <Header />

      <div className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-semibold mb-8">
          My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <p className="text-gray-500">
            Your wishlist is empty.
          </p>
        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {wishlist.map((product) => (

              <div key={product.id} className="bg-white rounded-lg overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover"
                />

                <div className="p-4">

                  <h2 className="font-semibold">
                    {product.name}
                  </h2>

                  <p className="mt-2 font-semibold">
                    ₹{product.price}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <Footer />

    </div>
  );
}

export default Wishlist;
