import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

   

const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Password does not match!");
    return;
  }

  try {
    const res = await axios.post("https://men-women-fashion-clothes.onrender.com/register/",{
        fullName: fullName,
        email: email.trim(),
        mobile: mobile,
        password: password
      }
    );

    alert(res.data.message);
    navigate("/login");

  } catch (err) {

    console.log("Register Error:", err.response?.data);

    if (err.response?.data?.email) {
      alert("Email already registered!");
    }
    else if (err.response?.data?.mobile) {
      alert("Mobile number already registered!");
    }
    else {
      alert("Registration Failed!");
    }
  }
};



  return (
    <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center px-4 py-10">

      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-sm">

        <h1 className="text-3xl font-bold tracking-[4px] text-center text-[#3B3935]">
          ELANE
        </h1>

        <h2 className="text-2xl font-semibold text-center mt-5">
          Create Account
        </h2>

        <p className="text-gray-500 text-center mt-2 mb-6">
          Join the ELANE community
        </p>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm mb-2">
             Name
          </label>

          <input
            type="text"
            placeholder="Enter your fullname"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-[#849078]"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <label className="block text-sm mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-[#849078]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="block text-sm mb-2">
            Mobile Number
          </label>

          <input
            type="tel"
            placeholder="Enter your mobile number"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-[#849078]"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          <label className="block text-sm mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 outline-none focus:border-[#849078]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label className="block text-sm mb-2">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm your password"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-6 outline-none focus:border-[#849078]"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-[#849078] text-white py-3 rounded-md hover:bg-[#707D66]"
          >
            Register
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#849078] font-semibold hover:underline"
          >
            Login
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

export default Register;
