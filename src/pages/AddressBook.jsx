
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AddressBook() {

  const [dob, setDob] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  const [profileId, setProfileId] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("access");

  // GET API
  useEffect(() => {

    const getAddress = async () => {

      try {

        const res = await axios.get(
          "https://men-women-fashion-clothes.onrender.com/api/userprofile/",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (res.data.length > 0) {

          const userProfile = res.data[0];

          setProfileId(userProfile.id);
          setDob(userProfile.dob || "");
          setCity(userProfile.city);
          setAddress(userProfile.address);

        }

      } catch (err) {

        console.log("Address API Error:", err.response?.data || err);

      } finally {

        setLoading(false);

      }

    };

    if (token) {
      getAddress();
    } else {
      setLoading(false);
    }

  }, [token]);

  // POST / PUT API
  const handleSubmit = async (e) => {

    e.preventDefault();

    const data = {
      dob: dob || null,
      city: city,
      address: address
    };

    try {

      if (profileId) {

        await axios.put(
          `https://men-women-fashion-clothes.onrender.com/api/userprofile/${profileId}/`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

      } else {

        const res = await axios.post(
          "https://men-women-fashion-clothes.onrender.com/api/userprofile/",
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setProfileId(res.data.id);

      }

      alert("Address Saved Successfully!");

    } catch (err) {

      console.log("Save Address Error:", err.response?.data || err);
      alert("Unable to save address!");

    }

  };

  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  if (!token) {
    return (
      <div className="text-center mt-20">
        <p>Please login to manage your address.</p>
        <Link to="/login" className="text-[#849078] underline">
          Login
        </Link>
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#F7F5F0]">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-semibold text-[#3B3935]">
          Address Book
        </h1>

        <p className="text-gray-500 mt-2 mb-10">
          Manage your personal details and address
        </p>

        <div className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">

          <h2 className="text-xl font-semibold text-[#3B3935] mb-7">
            Personal Address
          </h2>

          <form onSubmit={handleSubmit}>

            <label className="block text-sm mb-2">
              Date of Birth
            </label>

            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-3 mb-6 outline-none focus:border-[#849078]"
            />

            <label className="block text-sm mb-2">
              City
            </label>

            <input
              type="text"
              placeholder="Enter your city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 mb-6 outline-none focus:border-[#849078]"
            />

            <label className="block text-sm mb-2">
              Full Address
            </label>

            <textarea
              placeholder="Enter your full address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              rows="4"
              className="w-full border border-gray-300 rounded-md px-4 py-3 mb-6 outline-none focus:border-[#849078]"
            />

            <button
              type="submit"
              className="bg-[#849078] text-white px-8 py-3 rounded-md hover:bg-[#707D66]"
            >
              Save Address
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default AddressBook
