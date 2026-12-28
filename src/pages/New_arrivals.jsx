
import React from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";
import ProductCard from "../component/ProductCard";
import { products } from "../lib/products";

function NewArrivals() {

  const newProducts = products.filter(
    (product) => product.isNew === true
  );

  return (
    <>
      <Header />

      <section className="px-6 py-10">

        <h1 className="text-3xl font-semibold mb-2">
          New Arrivals
        </h1>

        <p className="text-gray-500 mb-8">
          Discover the latest styles at ELANE.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {newProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={(item) => console.log(item)}
              onAddToCart={(item) => console.log(item)}
            />
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default NewArrivals;
