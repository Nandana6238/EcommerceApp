import { Link } from "react-router-dom";

function Success(){

return(

<div className="container text-center mt-5">

<h1 className="text-success">

✔ Payment Successful

</h1>

<p>

Thank you for shopping with ShopEase.

</p>

<Link
to="/orders"
className="btn btn-primary me-3"
>

View Orders

</Link>

<Link
to="/products"
className="btn btn-dark"
>

Continue Shopping

</Link>

</div>

);

}

export default Success;