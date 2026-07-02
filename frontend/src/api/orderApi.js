import axios from "axios";
import BASE_URL from "../utils/baseURL";

const getAuthHeader = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  return { Authorization: `Bearer ${userInfo?.token}` };
};

export const placeOrder = async (orderItems, shippingAddress = {}) => {
  const { data } = await axios.post(
    `${BASE_URL}/api/orders`,
    { orderItems, shippingAddress },
    { headers: getAuthHeader() }
  );
  return data;
};

export const getMyOrders = async () => {
  const { data } = await axios.get(`${BASE_URL}/api/orders/myorders`, {
    headers: getAuthHeader(),
  });
  return data;
};

export const getAllOrders = async () => {
  const { data } = await axios.get(`${BASE_URL}/api/orders`, {
    headers: getAuthHeader(),
  });
  return data;
};

export const payOrder = async (orderId) => {
  const { data } = await axios.put(
    `${BASE_URL}/api/orders/${orderId}/pay`,
    {},
    { headers: getAuthHeader() }
  );
  return data;
};

export const deliverOrder = async (orderId) => {
  const { data } = await axios.put(
    `${BASE_URL}/api/orders/${orderId}/deliver`,
    {},
    { headers: getAuthHeader() }
  );
  return data;
};