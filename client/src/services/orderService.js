import axios from "axios";

const API = "http://localhost:5000/api/orders";

// Place Order
export const placeOrder = async (data) => {
  const res = await axios.post(API, data);
  return res.data;
};

// Get User Orders
export const getOrders = async (userId) => {
  const res = await axios.get(`${API}/${userId}`);
  return res.data;
};

// Get All Orders (Admin)
export const getAllOrders = async () => {
  const res = await axios.get(API);
  return res.data;
};

// Update Order Status
export const updateOrderStatus = async (id, status) => {
  const res = await axios.put(`${API}/${id}`, {
    status,
  });

  return res.data;
};