
import React from "react";
import { Link } from "react-router-dom";

function Orders() {

  return (
    <div className="min-h-screen bg-[#F7F5F0]">

      <div className="max-w-4xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-semibold text-[#3B3935]">
          My Orders
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          View and manage your orders
        </p>

        <div className="bg-white rounded-xl shadow-sm p-12 text-center">

          <div className="text-5xl mb-4">
            <span>🛍️</span>
          </div>

          <h2 className="text-xl font-semibold">
            No Orders Yet
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't placed any orders yet.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-[#849078] text-white px-6 py-3 rounded-md hover:bg-[#707D66]"
          >
            Continue Shopping
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Orders;
