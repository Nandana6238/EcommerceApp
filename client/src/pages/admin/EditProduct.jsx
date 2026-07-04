import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProductById,
  updateProduct,
} from "../../services/productService";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const data = await getProductById(id);
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProduct(id, product);
      alert("Product Updated Successfully");
      navigate("/admin/products");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="name"
          value={product.name}
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="description"
          value={product.description}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="category"
          value={product.category}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="image"
          value={product.image}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="stock"
          type="number"
          value={product.stock}
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Update Product
        </button>

      </form>
    </div>
  );
}

export default EditProduct;