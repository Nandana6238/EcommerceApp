import { useEffect, useState } from "react";
import {
  getAllOrders,
  updateOrderStatus,
} from "../../services/orderService";

function ManageOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      alert("Order Updated");
      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Manage Orders</h2>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="card p-3 mb-3"
          >
            <h5>
              Customer: {order.shippingAddress.name}
            </h5>

            <p>
              <strong>Phone:</strong>{" "}
              {order.shippingAddress.phone}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {order.shippingAddress.address}
            </p>

            <hr />

            <h6>Products</h6>

            <ul>
              {order.products.map((item) => (
                <li key={item._id}>
                  {item.product.name}
                  {" | "}
                  Qty: {item.quantity}
                </li>
              ))}
            </ul>

            <h5>Total: ₹ {order.totalAmount}</h5>

            <div className="mt-3">
              <label className="me-2">
                Status:
              </label>

              <select
                className="form-select"
                value={order.status}
                onChange={(e) =>
                  handleStatusChange(
                    order._id,
                    e.target.value
                  )
                }
              >
                <option>Pending</option>
                <option>Shipped</option>
                <option>Delivered</option>
              </select>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ManageOrders;