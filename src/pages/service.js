import React, { useEffect, useState } from "react";
import Axios from "axios";
import Swal from "sweetalert2";

function Service() {
  const [data, setData] = useState([]);

  useEffect(() => {
    Axios.get("http://localhost:6557/api/services")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching services:", error);
      });
  }, []);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleBookNow = async (item) => {
    const localData = localStorage.getItem("mydata");

    if (!localData) {
      Swal.fire({
        title: "Login Required",
        text: "Please log in to book a service",
        icon: "warning",
        confirmButtonText: "Login Now",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/login";
        }
      });
      return;
    }

    const confirmResult = await Swal.fire({
      title: `Book ${item.name}?`,
      text: `This will initiate a payment of ₹${item.price}. Continue?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, proceed",
      cancelButtonText: "Cancel",
    });

    if (!confirmResult.isConfirmed) {
      return;
    }

    const user = JSON.parse(localData);
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Failed to load Razorpay. Please try again.");
      return;
    }

    const options = {
      key: "rzp_test_60v2W0km5tB9fH",
      amount: item.price * 100,
      currency: "INR",
      name: "Visa Booking",
      description: `Booking for ${item.name}`,
      handler: function (response) {
        saveBooking(item, user.email, response.razorpay_payment_id);
      },
      prefill: {
        name: user.sname || "User",
        email: user.email,
        contact: "9999999999",
      },
      theme: {
        color: "#0d6efd",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const saveBooking = (item, email, paymentId) => {
    Axios.post("http://localhost:6557/api/savebook", {
      did: item.did,
      price: item.price,
      email: email,
    })
      .then((res) => {
        if (res.data.status === "success") {
          Axios.post("http://localhost:6557/api/confirm", {
            email: email,
            Bid: res.data.Bid,
          });

          Swal.fire({
            icon: "success",
            title: "Booking Confirmed!",
            text: "Check your email for confirmation.",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Failed to Save Booking",
            text: "Something went wrong while saving the booking.",
          });
        }
      })
      .catch((err) => {
        console.error("Save booking error:", err);
        Swal.fire("Error", "Could not complete booking", "error");
      });
  };

  return (
    <section className="service_section layout_padding">
      <div className="container">
        <div className="heading_container heading_center">
          <h2>Our Services</h2>
        </div>
        <div className="row">
          {data.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="box">
                <div className="img-box">
                  <img
                    src={`http://localhost:6557/public/${item.image}`}
                    alt={item.name}
                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                  />
                </div>
                <div className="detail-box">
                  <h5>{item.name}</h5>
                  <h5>City:{item.city}</h5>
                  <p>{item.description}</p>
                  <div className="price_box d-flex justify-content-between align-items-center">
                    <h6 className="price">₹{item.price}</h6>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleBookNow(item)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Service;
