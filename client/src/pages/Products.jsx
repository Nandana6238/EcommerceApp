import { useEffect, useState } from "react";

import { getProducts } from "../services/productService";
import { addToCart } from "../services/cartService";
import { useContext } from "react";
import { CartCountContext } from "../context/CartCountContext";
import { getCart } from "../services/cartService";

function Products() {

  const [products, setProducts] = useState([]);
  const { setCartCount } = useContext(CartCountContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };
  
  
  const handleAddToCart = async (productId) => {
  const userId = localStorage.getItem("userId");

  if (!userId) {
    alert("Please login first");
    return;
  }

  try {
    await addToCart({
      user: userId,
      product: productId,
      quantity: 1,
    });

    const cart = await getCart(userId);

const totalItems = cart.reduce(
  (sum, item) => sum + item.quantity,
  0
);

setCartCount(totalItems);

    alert("Product added to cart successfully");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to add product to cart"
    );
  }
  };
  return (
    <div className="container mt-4">
      <h2>Products</h2>

      <div className="row">
        {products.map((product) => (
          <div key={product._id} className="col-md-4 mb-4">

            <div className="card h-100">

              <img
                src={product.image}
                alt={product.name}
                className="card-img-top"
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5>{product.name}</h5>

                <p>{product.description}</p>

                <h4>₹ {product.price}</h4>

                <p>
                  Stock: {product.stock}
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => handleAddToCart(product._id)}
                >
                  Add To Cart
                </button>

              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;