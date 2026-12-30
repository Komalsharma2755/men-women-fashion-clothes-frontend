
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiUser } from "react-icons/fi";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { GrFavorite } from "react-icons/gr";
import { IoSearchSharp } from "react-icons/io5";
import { HiMenu } from "react-icons/hi";
import { FiX, FiChevronRight } from "react-icons/fi";

function Header() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [showAllSidebar, setShowAllSidebar] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("authChanged", updateLoginStatus);

    return () => {
      window.removeEventListener("authChanged", updateLoginStatus);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">

      {/* TOP HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-3 px-4 sm:px-6 md:px-12 py-3 md:py-4 bg-[#F7F5F0]">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-[4px] text-[#3B3935]">
          ELANE
        </Link>

        {/* Search Section */}
        <div className="flex items-center w-full order-last md:order-0 md:flex-1 md:max-w-2xl border border-[#D5DCCB] rounded-md bg-white">

          {/* All Categories Dropdown */}
          <div className="relative">

            <button
              onClick={() => setShowCategories(!showCategories)}
              className="px-3 md:px-5 py-3 text-sm border-r border-[#D5DCCB] whitespace-nowrap"
            >
              All Categories ⌄
            </button>

            {showCategories && (
              <div className="absolute top-full left-0 w-48 bg-white shadow-lg border rounded-md z-50 p-3">

                <Link to="/women" className="block py-2 text-sm hover:text-[#849078]">
                  Women
                </Link>

                <Link to="/men" className="block py-2 text-sm hover:text-[#849078]">
                  Men
                </Link>

                <Link to="/new_arrivals" className="block py-2 text-sm hover:text-[#849078]">
                  New Arrivals
                </Link>

                <Link to="/sale" className="block py-2 text-sm hover:text-[#849078]">
                  Sale
                </Link>

              </div>
            )}

          </div>

          {/* Search Input */}
          <input
            type="search"
            placeholder="Keyword here..."
            className="flex-1 min-w-0 px-3 md:px-5 py-3 outline-none text-sm bg-transparent"
          />

          {/* Search Button */}
          <button className="bg-[#3B3935] text-white px-5 py-3 hover:bg-[#849078]">
            <IoSearchSharp size={22} />
          </button>

        </div>

        
        {/* User Icons */}
      <div className="flex items-center gap-4 md:gap-5">

        {/* Favourite Icon */}
        <Link to="/wishlist" className="hover:text-[#849078]">
          <GrFavorite size={21} />
        </Link>

        {/* Cart Icon */}
        <Link to="/cart" className="hover:text-[#849078]">
          <AiOutlineShoppingCart size={27} />
        </Link>
      </div>


          {/* User Dropdown */}
          <div className="relative">

            <button
              onClick={() => setShowAccountMenu(!showAccountMenu)}
              className="hover:text-[#849078]"
            >
              <FiUser size={23} />
            </button>

            {showAccountMenu && (
              <div className="absolute right-0 top-10 w-40 bg-white shadow-lg border rounded-md p-3 z-50">

                <p className="font-semibold text-sm mb-2">
                  My Account
                </p>

                {isLoggedIn ? (
                  <>
                    <Link to="/profile" className="block py-2 text-sm hover:text-[#849078]">
                      My Profile
                    </Link>

                    <Link to="/orders" className="block py-2 text-sm hover:text-[#849078]">
                      My Orders
                    </Link>

                    <button
                      onClick={() => {
                        localStorage.removeItem("isLoggedIn");
                        setIsLoggedIn(false);
                        setShowAccountMenu(false);
                      }}
                      className="block py-2 text-sm hover:text-[#849078]"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block py-2 text-sm hover:text-[#849078]">
                      Login
                    </Link>

                    <Link to="/register" className="block py-2 text-sm hover:text-[#849078]">
                      Registration
                    </Link>
                  </>
                )}

              </div>
            )}

          </div>

        </div>

      {/* BOTTOM NAVBAR */}
      <div className="flex items-center bg-[#3B3935] text-white px-3 sm:px-6 md:px-12">

        {/* ALL BUTTON */}
      <button
        onClick={() => setShowAllSidebar(true)}
        className="flex items-center gap-3 bg-[#849078] px-6 py-4 font-semibold"
       >
       <HiMenu size={22} />
       ALL
        </button>

{/* ALL CATEGORIES SIDEBAR */}

{showAllSidebar && (

  <div className="fixed inset-0 z-100"> 

    {/* Background Overlay */}
    <div
      onClick={() => setShowAllSidebar(false)}
      className="absolute inset-0 bg-black/50"
    ></div>

    {/* Sidebar */}
    <div className="absolute top-0 left-0 h-full w-80 max-w-[85vw] bg-white text-[#3B3935] shadow-xl overflow-y-auto">

      {/* Sidebar Header */}
      <div className="flex justify-between items-center px-5 py-6 border-b">

        <h2 className="text-xl font-bold text-[#3B3935]">
          All Categories
        </h2>

        <button
          onClick={() => setShowAllSidebar(false)}
          className="text-2xl text-[#3B3935]"
        >
          <FiX />
        </button>

      </div>

      {/* WOMEN CATEGORY */}
      <div className="border-b">

        <button
          onClick={() =>
            setActiveCategory(activeCategory === "women" ? "" : "women")
          }
          className="flex justify-between items-center w-full px-6 py-5 text-[#3B3935] hover:bg-[#F7F5F0]"
        >

          <span className="flex items-center gap-4 font-medium">
            <span className="text-2xl">👗</span>
            Women
          </span>

          <FiChevronRight
            className={`transition-transform ${
              activeCategory === "women" ? "rotate-90" : ""
            }`}
          />

        </button>

        {activeCategory === "women" && (

          <div className="bg-[#F7F5F0] px-12 py-2">

            {[
              ["All Women", "/women"],
              ["T-Shirts", "/women/t-shirts"],
              ["Tops", "/women/tops"],
              ["Shirts", "/women/shirts"],
              ["Jeans", "/women/jeans"],
              ["Trousers", "/women/trousers"],
              ["Dresses", "/women/dresses"],
              ["Kurtis", "/women/kurtis"]
            ].map(([name, path]) => (

              <Link
                key={path}
                to={path}
                onClick={() => setShowAllSidebar(false)}
                className="block py-3 text-sm text-[#3B3935] hover:text-[#849078]"
              >
                {name}
              </Link>

            ))}

          </div>

        )}

      </div>

      {/* MEN CATEGORY */}
      <div className="border-b">

        <button
          onClick={() =>
            setActiveCategory(activeCategory === "men" ? "" : "men")
          }
          className="flex justify-between items-center w-full px-6 py-5 text-[#3B3935] hover:bg-[#F7F5F0]"
        >

          <span className="flex items-center gap-4 font-medium">
            <span className="text-2xl">👔</span>
            Men
          </span>

          <FiChevronRight
            className={`transition-transform ${
              activeCategory === "men" ? "rotate-90" : ""
            }`}
          />

        </button>

        {activeCategory === "men" && (

          <div className="bg-[#F7F5F0] px-12 py-2">

            {[
              ["All Men", "/men"],
              ["T-Shirts", "/men/t-shirts"],
              ["Shirts", "/men/shirts"],
              ["Jeans", "/men/jeans"],
              ["Trousers", "/men/trousers"],
              ["Pants", "/men/pants"],
              ["Jackets", "/men/jackets"],
              ["Hoodies", "/men/hoodies"]
            ].map(([name, path]) => (

              <Link
                key={path}
                to={path}
                onClick={() => setShowAllSidebar(false)}
                className="block py-3 text-sm text-[#3B3935] hover:text-[#849078]"
              >
                {name}
              </Link>

            ))}

          </div>

        )}

      </div>

    </div>

  </div>

)}


        {/* Navigation Links */}
        <div className="flex items-center gap-5 md:gap-10 px-5 md:px-10 overflow-x-auto whitespace-nowrap text-sm font-semibold">

          <Link to="/" className="hover:text-[#C5D0B9]">
            HOME
          </Link>

          <Link to="/women" className="hover:text-[#C5D0B9]">
            WOMEN
          </Link>

          <Link to="/men" className="hover:text-[#C5D0B9]">
            MEN
          </Link>

          <Link to="/new_arrivals" className="hover:text-[#C5D0B9]">
            NEW ARRIVALS
          </Link>

          <Link to="/sale" className="hover:text-[#C5D0B9]">
            SALE
          </Link>

        </div>

      </div>

    </header>
  );
}

export default Header;
