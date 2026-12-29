import React from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";
import ProductCard from "../component/ProductCard";
import { products } from "../lib/products";
import Categories from "./Categories";
import { useState, useEffect } from "react";
import { getProducts } from "../api/ProductApi";
import { useNavigate } from "react-router-dom";

function Home(){
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts()
      .then((res) => {
        setProducts(res.data);
        })
        .catch((error) => {
          console.log("Error fetching products:", error);
        });
  }, []);
    
  return (
    <div className="bg-[#F7F5F0] min-h-screen text-[#3B3935]">
      <Header /> 

      {/* Hero Section */}
      <section className="px-6 md:px-12 py-10">

        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Hero Text */}
          <div className="py-8">

            <p className="text-sm tracking-[3px] text-[#849078] mb-4">
              NEW COLLECTION
            </p>

            <h1 className="text-4xl md:text-6xl font-medium leading-tight">
              Style that
              <br />
              feels like you.
            </h1>

            <p className="text-gray-600 mt-5 max-w-md">
              Discover everyday fashion made effortlessly
              beautiful. Find your style with ELANE.
            </p>

            <div className="flex gap-4 mt-7">

              <button className="bg-[#849078] text-white px-6 py-3 hover:bg-[#707C65]">
                Shop Women
              </button>

              <button className="border border-[#849078] px-6 py-3 hover:bg-[#E5E9DF]">
                Shop Men
              </button>

            </div>

          </div>


          {/* Hero Image */}
          < div className="h-[55vh] md:h-full flex justify-center items-center">
            <img
              src="https://i.pinimg.com/236x/d2/d4/9c/d2d49cd27950c9dabea08a272d8d6e58.jpg"
              alt="Fashion collection"
              height="300"
              width="400"
              className="object-contain rounded-2xl"
              
            />
          </div>

        </div>

      </section>


      {/* Categories */}
      <Categories/>


     
{/* New Arrivals Section */}

<section className="px-6 md:px-12 py-12">

  <h2 className="text-3xl text-center mb-3">
    New Arrivals
  </h2>

  <p className="text-center text-gray-500 mb-8">
    Fresh styles for your wardrobe
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {products.map((product) => (

      <ProductCard
        key={product.id}
        product={product}
        onViewDetails={(selectedProduct) => navigate(`/product/${selectedProduct.id}`)}
        onAddToCart={(selectedProduct) => {alert(selectedProduct.name + " added to cart!");}}

      />

    ))}

  </div>

</section>

      {/* Collection Banner */}
      <section className="mx-6 md:mx-12 my-12 bg-[#E5E9DF] py-16 px-6 text-center">

        <p className="tracking-[3px] text-sm mb-4">
          THE ELANE COLLECTION
        </p>

        <h2 className="text-3xl md:text-4xl mb-4">
          A little something for your everyday style.
        </h2>

        <p className="text-gray-600 mb-6">
          Explore our latest collection and find your favourites.
        </p>

        <button className="bg-[#849078] text-white px-7 py-3 hover:bg-[#707C65]">
          Explore Now
        </button>

      </section>
      <Footer />
    </div>
  );
}

export default Home;
