import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { placeOrder } from "../services/orderService";

function Payment() {

  const location = useLocation();
  const navigate = useNavigate();

  const customer = location.state;

  const [method, setMethod] = useState("Cash on Delivery");

  const handlePayment = async () => {

    try{

      const userId = localStorage.getItem("userId");

      await placeOrder({
        user:userId,
        name:customer.name,
        address:customer.address,
        phone:customer.phone
      });

      navigate("/success");

    }

    catch(error){

      alert("Payment Failed");

    }

  };

  return(

<div className="container mt-5">

<h2 className="mb-4">
Payment
</h2>

<div className="card p-4">

<h4>Select Payment Method</h4>

<div className="form-check mt-3">

<input
className="form-check-input"
type="radio"
checked={method==="Cash on Delivery"}
onChange={()=>setMethod("Cash on Delivery")}
/>

<label className="form-check-label">
Cash on Delivery
</label>

</div>

<div className="form-check">

<input
className="form-check-input"
type="radio"
checked={method==="UPI"}
onChange={()=>setMethod("UPI")}
/>

<label className="form-check-label">
UPI
</label>

</div>

<div className="form-check">

<input
className="form-check-input"
type="radio"
checked={method==="Card"}
onChange={()=>setMethod("Card")}
/>

<label className="form-check-label">
Credit / Debit Card
</label>

</div>

<button
className="btn btn-success mt-4"
onClick={handlePayment}
>

Pay Now

</button>

</div>

</div>

  );

}

export default Payment;