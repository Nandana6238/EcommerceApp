import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* Hero Section */}

      <div
        className="text-white text-center py-5"
        style={{
         backgroundImage:
           "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80')",
         backgroundSize: "cover",
         backgroundPosition: "center",
         backgroundRepeat: "no-repeat",
         minHeight: "500px",
         display: "flex",
         alignItems: "center",
         justifyContent: "center",}}
      >
        <div className="container">

          <h1 className="display-4 fw-bold">
            Welcome to ShopEase
          </h1>

          <p className="lead">
            Shop smarter with thousands of amazing products.
          </p>

          <Link
            to="/products"
            className="btn btn-warning btn-lg mt-3 me-3"
          >
            Shop Now
          </Link>

          <Link
            to="/products"
            className="btn btn-outline-light btn-lg mt-3"
          >
            Browse Products
          </Link>

        </div>
      </div>

      <h2 className="text-center fw-bold my-5">
  🔥 Trending Products
</h2>

<div className="row">
  {/* Display first 4 products */}
</div>

<div className="text-center mt-4">
  <Link
    to="/products"
    className="btn btn-dark btn-lg"
  >
    View All Products
  </Link>
</div>

      {/* Categories */}

      <div className="container my-5">

  <h2 className="text-center fw-bold mb-4">
    Shop by Category
  </h2>

  <div className="d-flex justify-content-center gap-4 flex-wrap">

    <div className="text-center">
      <div className="category-icon rounded-circle bg-light shadow p-4">
        <h1>💻</h1>
      </div>
      <p className="mt-2 fw-semibold">Electronics</p>
    </div>

    <div className="text-center">
      <div className="category-icon rounded-circle bg-light shadow p-4">
        <h1>👕</h1>
      </div>
      <p className="mt-2 fw-semibold">Fashion</p>
    </div>

    <div className="text-center">
      <div className="category-icon rounded-circle bg-light shadow p-4">
        <h1>📱</h1>
      </div>
      <p className="mt-2 fw-semibold">Mobiles</p>
    </div>

    <div className="text-center">
      <div className="category-icon rounded-circle bg-light shadow p-4">
        <h1>📚</h1>
      </div>
      <p className="mt-2 fw-semibold">Books</p>
    </div>
  </div>

</div>
      {/* Features */}

      <div className="bg-light py-5">

<h2 className="text-center mb-5">
Why Choose ShopEase?
</h2>

<div className="row text-center">

<div className="col-md-3">
<h1>🚚</h1>
<h4>Fast Delivery</h4>
<p>Across India</p>
</div>

<div className="col-md-3">
<h1>🔒</h1>
<h4>Secure Payment</h4>
<p>100% Safe</p>
</div>

<div className="col-md-3">
<h1>💯</h1>
<h4>Original Products</h4>
<p>Trusted Brands</p>
</div>

<div className="col-md-3">
<h1>↩️</h1>
<h4>Easy Returns</h4>
<p>7 Day Return Policy</p>
</div>

</div>

</div>
     

     <div className="container my-5">

<h2 className="text-center">
💬 What Customers Say
</h2>

<div className="row mt-4">

<div className="col-md-4">

<div className="card shadow p-4">

⭐⭐⭐⭐⭐

<p>
Amazing shopping experience.
</p>

<strong>Rahul</strong>

</div>

</div>

<div className="col-md-4">

<div className="card shadow p-4">

⭐⭐⭐⭐⭐

<p>
Fast delivery and excellent quality.
</p>

<strong>Priya</strong>

</div>

</div>

<div className="col-md-4">

<div className="card shadow p-4">

⭐⭐⭐⭐⭐

<p>
Highly recommended!
</p>

<strong>Arjun</strong>

</div>

</div>

</div>

</div>

      {/* Footer */}

      <footer className="bg-dark text-white py-5">

<div className="container">

<div className="row">

<div className="col-md-4">
<h4>ShopEase</h4>
<p>Your trusted shopping destination.</p>
</div>

<div className="col-md-4">
<h5>Quick Links</h5>
<p>Home</p>
<p>Products</p>
<p>Orders</p>
</div>

<div className="col-md-4">
<h5>Contact</h5>
<p>📧 support@shopease.com</p>
<p>📞 +91 9876543210</p>
</div>

</div>

<hr />

<div className="text-center">
© 2026 ShopEase
</div>

</div>

</footer>

    </div>
  );
}

export default Home;