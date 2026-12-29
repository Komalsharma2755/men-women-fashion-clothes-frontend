import axios from "axios";

const productAPI = axios.create({
  baseURL: "https://men-women-fashion-clothes.onrender.com/",
});

export const getProducts = () => {
  return productAPI.get("products/");
};