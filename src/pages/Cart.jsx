
import React, { useState, useEffect } from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";

function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem("cart")
    ) || [];

    setCart(savedCart);
  }, []);

  const removeItem = (index) => {
    const updatedCart = cart.filter(
      (item, i) => i !== index
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const totalAmount = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="bg-[#F7F5F0] min-h-screen text-[#3B3935]">

      <Header />

      <div className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-semibold mb-8">
          My Shopping Cart
        </h1>

        {cart.length === 0 ? (

          <p className="text-gray-500">
            Your cart is empty.
          </p>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="md:col-span-2 space-y-5">

              {cart.map((product, index) => (

                <div
                  key={index}
                  className="bg-white p-4 rounded-lg flex gap-5"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-28 h-32 object-cover rounded"
                  />

                  <div className="flex-1">

                    <h2 className="font-semibold text-lg">
                      {product.name}
                    </h2>

                    <p className="mt-2">
                      Size: {product.selectedSize}
                    </p>

                    <p className="mt-1">
                      Quantity: {product.quantity}
                    </p>

                    <p className="font-semibold mt-2">
                      ₹{product.price}
                    </p>

                    <button
                      onClick={() => removeItem(index)}
                      className="text-red-600 text-sm mt-3"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            <div className="bg-white p-6 rounded-lg h-fit">

              <h2 className="text-xl font-semibold mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4">
                <span>Total Items</span>
                <span>{cart.reduce((total, item) => total + item.quantity, 0)}</span>
              </div>

              <div className="flex justify-between font-semibold text-lg border-t pt-4">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>

            </div>

          </div>

        )}

      </div>

      <Footer />

    </div>
  );
}

export default Cart;
