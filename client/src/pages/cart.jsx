import { useEffect, useState } from "react";
import { getCart, removeCartItem, updateCart, } from "../services/cartService";
import { useContext } from "react";
import { CartCountContext } from "../context/CartCountContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const { setCartCount } = useContext(CartCountContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
  try {
    const userId = localStorage.getItem("userId");
    console.log("User ID:", userId);

    const data = await getCart(userId);
    console.log("Cart Data:", data);

    setCart(data);

    // Update navbar cart count
    const totalItems = data.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    setCartCount(totalItems);

  } catch (error) {
    console.log(error);
  }
};

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const increaseQuantity = async (item) => {
  try {
    await updateCart(item._id, {
      quantity: item.quantity + 1,
    });

    fetchCart();
  } catch (error) {
    console.log(error);
  }
};

const decreaseQuantity = async (item) => {
  try {
    if (item.quantity === 1) {
      await removeCartItem(item._id);
    } else {
      await updateCart(item._id, {
        quantity: item.quantity - 1,
      });
    }

    fetchCart();
  } catch (error) {
    console.log(error);
  }
};

  console.log("Cart state:", cart);

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id} className="card mb-3 p-3">
              <div className="row align-items-center">
                <div className="col-md-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="img-fluid"
                  />
                </div>

                <div className="col-md-6">
                  <h5>{item.product.name}</h5>
                  <p>{item.product.description}</p>
                  <h6>₹ {item.product.price}</h6>
                  <div style={{ marginTop: "10px" }}>
  <button
    className="btn btn-primary"
    onClick={() => decreaseQuantity(item)}
  >
    -
  </button>

  <span style={{ margin: "0 15px", fontWeight: "bold", fontSize: "20px" }}>
    {item.quantity}
  </span>

  <button
    className="btn btn-primary"
    onClick={() => increaseQuantity(item)}
  >
    +
  </button>
</div>
                </div>

                <div className="col-md-3">
                  <button
                    className="btn btn-danger"
                    onClick={() => handleRemove(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <h3>Total: ₹ {total}</h3>
          <div className="mt-3">
  <button
    className="btn btn-success"
    onClick={() => navigate("/checkout")}
  >
    Proceed to Checkout
  </button>
</div>
        </>
      )}
    </div>
  );
}

export default Cart;