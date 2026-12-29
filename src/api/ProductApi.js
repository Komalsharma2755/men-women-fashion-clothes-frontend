import axios from "axios";

const productAPI = axios.create({
  baseURL: "http://127.0.0.1:8000/",
});

export const getProducts = () => {
  return productAPI.get("products/");
};