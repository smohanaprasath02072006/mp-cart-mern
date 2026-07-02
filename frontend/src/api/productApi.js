import axios from "axios";
import BASE_URL from "../utils/baseURL";

export const getProducts = async (search = "") => {
  const { data } = await axios.get(
    `${BASE_URL}/api/products${search ? `?search=${search}` : ""}`
  );
  return data;
};

export const getProductById = async (id) => {
  const { data } = await axios.get(`${BASE_URL}/api/products/${id}`);
  return data;
};

export const createProduct = async (formData) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { data } = await axios.post(`${BASE_URL}/api/products`, formData, {
    headers: {
      Authorization: `Bearer ${userInfo?.token}`,
    },
  });
  return data;
};

export const updateProduct = async (id, payload) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const isFormData = payload instanceof FormData;

  const { data } = await axios.put(`${BASE_URL}/api/products/${id}`, payload, {
    headers: {
      Authorization: `Bearer ${userInfo?.token}`,
      ...(!isFormData && { "Content-Type": "application/json" }),
    },
  });
  return data;
};

export const deleteProduct = async (id) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const { data } = await axios.delete(`${BASE_URL}/api/products/${id}`, {
    headers: { Authorization: `Bearer ${userInfo?.token}` },
  });
  return data;
};