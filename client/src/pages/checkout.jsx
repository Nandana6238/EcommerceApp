import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../services/orderService";
import { getCart } from "../services/cartService";
import { useEffect } from "react";

function Checkout() {
  console.log("Checkout page loaded");
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  fetchCart();
}, []);

const fetchCart = async () => {
  try {
    const userId = localStorage.getItem("userId");
    console.log("Checkout User ID:", userId);

    const data = await getCart(userId);

    console.log("Checkout API Response:", data);

    setCart(data);
  } catch (error) {
    console.log("Checkout Error:", error);
  }
};

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const total = cart.reduce(
  (sum, item) => sum + item.product.price * item.quantity,
  0
);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const userId = localStorage.getItem("userId");

    navigate("/payment",{
    state:formData
  });

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Failed to place order"
    );
  }
};

  return (
    <div className="container mt-4">
      <h2>Checkout</h2>

      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: "500px" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="form-control mb-3"
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          className="form-control mb-3"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="form-control mb-3"
          onChange={handleChange}
        />

        <h4>Total: ₹ {total}</h4>

        <button
          type="submit"
          className="btn btn-success"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;