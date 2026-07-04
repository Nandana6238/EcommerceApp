import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const data = await getOrders(userId);

      setOrders(data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">

      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="card p-3 mb-4"
          >

            <h5>
              Order ID: {order._id}
            </h5>

            <p>
              <strong>Total:</strong> ₹ {order.totalAmount}
            </p>
            <p>
             <strong>Status:</strong>{" "}
              <span
                className={
                order.status === "Delivered"
                ? "text-success"
                : order.status === "Shipped"
                ? "text-primary"
                : "text-warning"
               }
              >
               {order.status}
              </span>
            </p>

            <p>
              <strong>Placed On:</strong>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>

            <hr />

            {order.products.map((item) => (
              <div
                key={item.product._id}
                className="mb-3"
              >
                <div className="row">

                  <div className="col-md-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="img-fluid"
                    />
                  </div>

                  <div className="col-md-9">

                    <h5>{item.product.name}</h5>

                    <p>{item.product.description}</p>

                    <p>
                      Price: ₹ {item.product.price}
                    </p>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                  </div>

                </div>

                <hr />

              </div>
            ))}

          </div>
        ))
      )}

    </div>
  );
}

export default Orders;