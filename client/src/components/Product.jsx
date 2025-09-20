import React from "react";
import tshirt from "../assets/tshirt.jpg";

const Product = () => {
  const amount = 500;
  const currency = "INR";
  const receiptId = "qwsaq1";

  const paymentHandler = async (e) => {
    const response = await fetch("http://localhost:5000/order", {
      method: "POST",
      body: JSON.stringify({
        amount,
        currency,
        receipt: receiptId,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const order = await response.json();
    console.log(order);

    var options = {
      key: "rzp_test_RIghAz8GnOOwxk", // Enter the Key ID generated from the Dashboard
      amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency,
      name: "Acme Corp",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: order.id, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      handler: async function (response) {
        const body = {
            ...response,
        };
        const validateRes = await fetch("http://localhost:5000/order/validate", {
            method: "POST",
            body: JSON.stringify(body),
            headers: {
                "Content-Type": "application/json",
            },
        });
        const jsonRes = await validateRes.json();
        console.log(jsonRes);
        
      },
      prefill: {
        name: "Karan Bhandari",
        email: "karanbhandari.kb@example.com",
        contact: "9000090000",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };
    var rzp1 = new window.Razorpay(options);
    rzp1.on("payment.failed", function (response) {
      alert(response.error.code);
      alert(response.error.description);
      alert(response.error.source);
      alert(response.error.step);
      alert(response.error.reason);
      alert(response.error.metadata.order_id);
      alert(response.error.metadata.payment_id);
    });
    rzp1.open();
    e.preventDefault();
  };

  return (
    <div className="flex flex-col justify-center items-center p-5 rounded-2xl bg-gray-200">
      <h2>Tshirt</h2>
      <p>Solid cotton Tshirt</p>
      <img src={tshirt} alt="tshirt" className="w-50" />
      <button
        className="bg-black w-15 h-8 rounded-2xl m-2 text-white hover:cursor-pointer"
        onClick={paymentHandler}
      >
        PAY
      </button>
    </div>
  );
};

export default Product;
