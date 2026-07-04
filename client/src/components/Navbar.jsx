import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { getCart } from "../services/cartService";
import { CartCountContext } from "../context/CartCountContext";

function Navbar() {
  const navigate = useNavigate();
  const { cartCount, setCartCount } = useContext(CartCountContext);

  useEffect(() => {
  fetchCartCount();
}, []);

const fetchCartCount = async () => {
  try {
    const userId = localStorage.getItem("userId");

    if (!userId) return;

    const cart = await getCart(userId);

    const totalItems = cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    setCartCount(totalItems);
  } catch (error) {
    console.log(error);
  }
};

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          🛍️ ShopEase
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                🛒 Cart
                 <span className="badge bg-danger ms-2">
                   {cartCount}
                 </span>
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/orders">
                Orders
              </Link>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Admin
              </a>

              <ul className="dropdown-menu">
                <li>
                  <Link
                    className="dropdown-item"
                    to="/admin"
                  >
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    to="/admin/products"
                  >
                    Manage Products
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item"
                    to="/admin/add-product"
                  >
                    Add Product
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item"
                    to="/admin/orders"
                  >
                    Manage Orders
                  </Link>
                </li>
              </ul>
            </li>

          </ul>

          <ul className="navbar-nav">

            {!token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button
                  className="btn btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </li>
            )}

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;