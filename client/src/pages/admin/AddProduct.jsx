import { useState } from "react";
import { addProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addProduct(product);
      alert("Product Added Successfully!");
      navigate("/admin/products");
    } catch (error) {
      alert("Failed to add product");
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="name"
          placeholder="Product Name"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="price"
          type="number"
          placeholder="Price"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="stock"
          type="number"
          placeholder="Stock"
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Add Product
        </button>

      </form>
    </div>
  );
}

export default AddProduct;