
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const navigate = useNavigate();

      const handleSubmit = async (e) => {
      e.preventDefault();
      

  try {
    const res = await axios.post("https://men-women-fashion-clothes.onrender.com/login/", {
      email: email,
      password: password
    });

    console.log(res.data);

    if (res.data.access) {
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(res.data.user));

      window.dispatchEvent(new Event("authChanged"));

      alert("Login Successfully!");
      navigate("/");
    }
    else {
      alert(res.data.message);
    }

  } catch (err) {
    console.log("Login API Error:", err);
    console.log("Backend Error:", err.response?.data);

    alert("Login Failed!");
  }
};
 
  return (
    <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center px-4 py-10">

      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-sm">

        <h1 className="text-3xl font-bold tracking-[4px] text-center text-[#3B3935]">
          ELANE
        </h1>

        <h2 className="text-2xl font-semibold text-center mt-6">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-center mt-2 mb-7">
          Login to your account
        </p>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-5 outline-none focus:border-[#849078]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            
          />

          <label className="block text-sm mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-[#849078]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="text-right mt-3 mb-6">
            <Link
              to="/forgot-password"
              className="text-sm text-[#849078] hover:underline"

            >
              Forgot Password?
            </Link>
          </div> 

          <button
            type="submit"
            className="w-full bg-[#849078] text-white py-3 rounded-md hover:bg-[#707D66]"
          >
            Login
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#849078] font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

        <div className="text-center mt-5">
          <Link to="/" className="text-sm text-gray-500 hover:underline">
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  );



}

export default Login;
