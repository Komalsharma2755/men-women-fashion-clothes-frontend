
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";
import { getProducts } from "../api/ProductApi";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    getProducts()
      .then((res) => {
        const selectedProduct = res.data.find(
          (item) => item.id === Number(id)
        );

        setProduct(selectedProduct);
        const savedWishlist = JSON.parse(
         localStorage.getItem("wishlist")
        ) || [];

        setFavorite(
         savedWishlist.some((item) => item.id === selectedProduct.id)
        );

      })
      .catch((error) => {
        console.log("Error fetching product:", error);
      });
  }, [id]);

  if (!product) {
    return <p className="text-center mt-20">Loading Product...</p>;
  }

  return (
    <div className="bg-[#F7F5F0] min-h-screen text-[#3B3935]">

      <Header />

      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-137.5 object-cover rounded-lg"
            />
          </div>

          <div className="py-6">

            
        <div className="flex justify-between items-center mb-4">

        <h1 className="text-3xl font-semibold">
            {product.name}
        </h1>

        
        
        <button
        onClick={() => {
            let wishlist = JSON.parse(
            localStorage.getItem("wishlist")
            ) || [];

            if (favorite) {
            wishlist = wishlist.filter(
                (item) => item.id !== product.id
            );

            setFavorite(false);
            } else {
            wishlist.push(product);

            setFavorite(true);
            }

            localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
            );
        }}
        className="text-3xl"
        >
        {favorite ? "♥" : "♡"}
        </button>



        </div>


            <div className="flex gap-3 items-center mb-6">
              <span className="text-gray-400 line-through">
                ₹{product.original_price}
              </span>

              <span className="text-2xl font-semibold">
                ₹{product.price}
              </span>

              <span className="text-red-600">
                {product.discount}% OFF
              </span>
            </div>

            <p className="text-gray-600 mb-8">
              {product.description || "Discover your style with ELANE."}
            </p>



        <div className="mb-6">
            <h3 className="font-semibold mb-3">Select Size</h3>

            
        <div className="flex gap-3">
        {["S", "M", "L", "XL"].map((size) => (
        <button
        key={size}
        onClick={() => setSelectedSize(size)}
        className={`border px-5 py-3 ${
            selectedSize === size
            ? "bg-[#849078] text-white"
            : "border-[#849078] hover:bg-[#849078] hover:text-white"
        }`}
        >
        {size}
        </button>
        ))}
        </div>

        <p className="mt-3 text-sm">
        Selected Size: {selectedSize || "Please select a size"}
        </p>

        </div>


            <div className="mb-6">
            <h3 className="font-semibold mb-3">Quantity</h3>

            <div className="flex items-center gap-5">
                <button
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                className="border border-[#849078] px-4 py-2"
                >
                −
                </button>

                <span className="text-lg">{quantity}</span>

                <button
                onClick={() => setQuantity(quantity + 1)}
                className="border border-[#849078] px-4 py-2"
                >
                +
                </button>
            </div>
            </div>


            
        <button
          onClick={() => {
            if (!selectedSize) {
              alert("Please select a size first!");
              return;
            }

            let cart = JSON.parse(
              localStorage.getItem("cart")
            ) || [];

            const existingItem = cart.find(
              (item) =>
                item.id === product.id &&
                item.selectedSize === selectedSize
            );

            if (existingItem) {
              existingItem.quantity += quantity;
            } else {
              cart.push({
                ...product,
                selectedSize: selectedSize,
                quantity: quantity,
              });
            }

            localStorage.setItem(
              "cart",
              JSON.stringify(cart)
            );

            alert("Product added to cart!");
          }}
          className="w-full bg-[#849078] text-white py-3 mb-4"
        >
          Add to Cart
        </button>


            <button className="w-full border border-[#849078] py-3">
              Order Now
            </button>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default ProductDetails;
