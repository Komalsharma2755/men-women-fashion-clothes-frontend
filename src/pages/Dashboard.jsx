import React from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";

function Dashboard() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#F7F5F0] p-10">

        <h1 className="text-3xl font-semibold">
          Welcome to ELANE!
        </h1>

        <p className="mt-3 text-gray-600">
          You have successfully logged in.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default Dashboard;