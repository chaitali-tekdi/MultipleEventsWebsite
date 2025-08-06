// src/pages/PaymentPage.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./BookingForm.css";
import galleryImg from "../assets/nature.jpg";
import { useNavigate, useLocation } from "react-router-dom";

function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    name,
    img,
    date,
    location: destLocation,
    hours,
  } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePaymentSelect = (e) => {
    setPaymentMethod(e.target.value);
  };

  const handlePayNow = () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }
    alert(`Proceeding with payment method: ${paymentMethod}`);
    // Integrate your payment API or logic here
  };
  
  //razorpay payment
  return (
    <>
      <Navbar customBg="bgnavbar"/>

      <div className="booking-container container">
        <div className="below-section">
          <div className="left-section">

            <div className="paybookingimgdata">
              <img
                src={img || galleryImg}
                alt={name || "Booking Image"}
                className="bookingmain-image"
              />
              <div className="bookingdata">
                <h2 className="bookingeventname">{name || "Event Name"}</h2>
                <p className="bookingeventdate">📅 {date || "Event Date"}</p>
                <p className="bookingeventlocation">
                  📍 {destLocation || "Event Location"}
                </p>
                <p className="bookingeventhours">
                  🕒 {hours || "Operating Hours"}
                </p>
              </div>
            </div>
          </div>


          <div class="right-section ticket-box">
            <h4 class="ticket-heading">Your Tickets</h4>
            <div class="ticket-content">
              <div class="ticket-item">
                <div className="slotstiming">
                  <span>Slot1 (06:00AM to 10:00AM)</span>
                  <span>
                    x&nbsp;<strong>1</strong>
                  </span>
                </div>
                <div>
                  <span class="price">10 ₹</span>
                </div>
              </div>
              <div class="ticket-total">
                <strong>Total</strong>
                <span class="price">10 ₹</span>
              </div>
              <div class="ticket-payable">
                <strong>Payable</strong>
                <span class="price orange">10 ₹</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default PaymentPage;
