
import React from "react";
import { Link } from "react-router-dom";

function Profile() {

  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="min-h-screen bg-[#F7F5F0]">

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Page Heading */}
        <h1 className="text-3xl font-semibold text-[#3B3935]">
          My Account
        </h1>

        <p className="text-gray-500 mt-2 mb-10">
          Welcome to your ELANE account
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* LEFT SIDEBAR */}
          <div className="bg-white rounded-xl shadow-sm p-5 h-fit">

            <h2 className="text-lg font-semibold text-[#3B3935] mb-5">
              My Account
            </h2>

            <div className="flex flex-col gap-2">

              <Link
                to="/profile"
                className="bg-[#849078] text-white px-4 py-3 rounded-md"
              >
                My Profile
              </Link>

              <Link
                to="/addresses"
                className="text-[#3B3935] px-4 py-3 hover:bg-[#F7F5F0] rounded-md"
              >
                Address Book
              </Link>

              <Link
                to="/orders"
                className="text-[#3B3935] px-4 py-3 hover:bg-[#F7F5F0] rounded-md"
              >
                My Orders
              </Link>

              <Link
                to="/change-password"
                className="text-[#3B3935] px-4 py-3 hover:bg-[#F7F5F0] rounded-md"
              >
                Change Password
              </Link>

              <button
                onClick={() => {
                  localStorage.removeItem("access");
                  localStorage.removeItem("refresh");
                  localStorage.removeItem("isLoggedIn");
                  localStorage.removeItem("currentUser");

                  window.dispatchEvent(new Event("authChanged"));

                  window.location.href = "/";
                }}
                className="text-left text-red-600 px-4 py-3 hover:bg-red-50 rounded-md"
              >
                Logout
              </button>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="md:col-span-3 bg-white rounded-xl shadow-sm p-8">

            <h2 className="text-xl font-semibold text-[#3B3935] border-b pb-5">
              Personal Information
            </h2>

            {user ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">

                <div>
                  <p className="text-sm text-gray-500 mb-2">
                    Full Name
                  </p>
                  <p className="font-medium text-[#3B3935]">
                    {user.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">
                    Email Address
                  </p>
                  <p className="font-medium text-[#3B3935]">
                    {user.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">
                    Mobile Number
                  </p>
                  <p className="font-medium text-[#3B3935]">
                    {user.mobile}
                  </p>
                </div>

              </div>

            ) : (

              <p className="text-gray-500 mt-8">
                Please login to view your profile.
              </p>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;
