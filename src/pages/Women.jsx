
import React from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";
import ProductCard from "../component/ProductCard";
import { products } from "../lib/products";

function Women() {

  const womenProducts = products.filter(
    (product) => product.category === "Women"
  );

  return (
    <>
      <Header />

      <section className="px-6 py-10">

        <h1 className="text-3xl font-semibold mb-2">
          Women's Collection
        </h1>

        <p className="text-gray-500 mb-8">
          Explore our latest women's clothing collection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {womenProducts.map((product) => (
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

export default Women;
