import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./BookingForm.css";
import galleryImg from "../assets/nature.jpg";
import { useNavigate, useLocation } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();

  const locationData = useLocation();
  const {
    name,
    img,
    date,
    hours,
    location: destLocation,
    selectedSlot,
  } = locationData.state || {};

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "India",
    state: "",
    city: "",
    zip: "",
    address: "",
    note: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};

    if (!/^[A-Za-z ]{2,}$/.test(form.firstName))
      err.firstName = "Enter valid first name";

    if (!/^[A-Za-z ]{2,}$/.test(form.lastName))
      err.lastName = "Enter valid last name";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Enter valid email";

    if (!/^\d{10}$/.test(form.phone)) err.phone = "Enter 10-digit phone";

    if (!form.state) err.state = "Select a state";

    if (!/^[A-Za-z ]{2,}$/.test(form.city)) err.city = "Enter valid city";

    if (!/^\d{4,6}$/.test(form.zip)) err.zip = "Enter valid ZIP code";

    if (!form.address.trim()) err.address = "Address is required";

    if (!/^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/.test(form.vehicle))
      err.vehicle = "Enter valid vehicle number (e.g., MH12AB1234)";

    return err;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // Form is valid, now navigate
      // navigate("/payment");
      navigate("/invoice", { state: form });
    }
  };

  return (
    <>
      <Navbar customBg="bgnavbar" />

      <div className="booking-container container">
        <div className="bookingimgdata">
          {/* <img
            src={galleryImg}
            alt="Sinhagad Fort"
            className="bookingmain-image"
          />
          <div className="bookingdata">
            <h2 className="bookingeventname">Sinhagad Fort, Pune</h2>
            <p className="bookingeventdate">📅 July 29, 2025, 6:00 am</p>
            <p className="bookingeventlocation">
              📍 Sinhagad Ghat Road, Thoptewadi, Maharashtra
            </p>
          </div> */}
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
            <p className="bookingeventhours">🕒 {hours || "Operating Hours"}</p>
          </div>
        </div>

        <div className="below-section">
          {/* RIGHT SIDE – Billing Form */}
          <div className="left-section">
            <div>
              <h3 className="billing-heading">Billing Details:</h3>
            </div>
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-pair">
                <div className="form-row">
                  <label>First Name*</label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && (
                    <span className="error">{errors.firstName}</span>
                  )}
                </div>
                <div className="form-row">
                  <label>Last Name*</label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && (
                    <span className="error">{errors.lastName}</span>
                  )}
                </div>
              </div>

              <div className="form-pair">
                <div className="form-row">
                  <label>Email*</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="error">{errors.email}</span>
                  )}
                </div>
                <div className="form-row">
                  <label>Mobile Number*</label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && (
                    <span className="error">{errors.phone}</span>
                  )}
                </div>
              </div>

              {/* <div className="form-pair">
                <div className="form-row">
                  <label>Country</label>
                  <input type="text" value="India" disabled />
                </div>
                <div className="form-row">
                  <label>State*</label>
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Goa">Goa</option>
                    <option value="Karnataka">Karnataka</option>
                  </select>
                  {errors.state && (
                    <span className="error">{errors.state}</span>
                  )}
                </div>
              </div> */}

              {/* <div className="form-pair">
                <div className="form-row">
                  <label>City*</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                  />
                  {errors.city && <span className="error">{errors.city}</span>}
                </div>
                <div className="form-row">
                  <label>Zip Code*</label>
                  <input
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                  />
                  {errors.zip && <span className="error">{errors.zip}</span>}
                </div>
              </div> */}

              <div className="form-pair">
                {/* <div className="form-row">
                  <label>Address*</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                  />
                  {errors.address && (
                    <span className="error">{errors.address}</span>
                  )}
                </div> */}

                <div className="form-row">
                  <label>Vehicle Number*</label>
                  <input
                    type="text"
                    name="vehicle"
                    value={form.vehicle}
                    onChange={handleChange}
                    placeholder="e.g., MH12AB1234"
                  />
                  {errors.vehicle && (
                    <span className="error">{errors.vehicle}</span>
                  )}
                </div>

                <div className="form-row">
                  <label>How many tickets you want</label>
                  <select name="note" value={form.note} onChange={handleChange}>
                    <option value="">Select</option>
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* <button
                type="submit"
                className="submit-btn"
                onClick={() =>
                  navigate("/payment", {
                    state: {
                      name,
                      img,
                      date,
                      location: destLocation,
                      hours,
                    },
                  })
                }
              >
                Proceed to Pay
              </button> */}

              <button
                type="submit"
                className="submit-btn"
                onClick={() =>
                  navigate("/invoice", {
                    state: {
                      name,
                      img,
                      date,
                      location: destLocation,
                      hours,
                      tickets: form.note || 1,
                      vehicle: form.vehicle,
                      firstName: form.firstName,
                      lastName: form.lastName,
                      email: form.email,
                      phone: form.phone,
                      selectedSlot,
                    },
                  })
                }
              >
                Proceed to Pay
              </button>

              {/* <button
                type="submit"
                className="submit-btn"
                onClick={() =>
                  navigate("/ticket", {
                    state: {
                      name,
                      img,
                      date,
                      location: destLocation,
                      hours,
                      tickets: form.note || 1,
                      vehicle: form.vehicle,
                      firstName: form.firstName,
                      lastName: form.lastName,
                      email: form.email,
                      phone: form.phone,
                    },
                  })
                }
              >
                Proceed to Pay
              </button> */}
            </form>
          </div>

          {/* LEFT SIDE – Ticket Summary */}

          <div className="right-section ticket-box">
            <h4 className="ticket-heading">Your Tickets</h4>
            <div className="ticket-content">
              <div className="ticket-item">
                <div className="slotstiming">
                  <span>{selectedSlot?.label || "No Slot Selected"}</span>
                  <span>
                    x&nbsp;<strong>{form.note || 1}</strong>
                  </span>
                </div>
                <div>
                  <span className="price">
                    {selectedSlot?.price
                      ? selectedSlot.price * (form.note || 1)
                      : 0}{" "}
                    ₹
                  </span>
                </div>
              </div>

              <div className="ticket-total">
                <strong>Total</strong>
                <span className="price">
                  {selectedSlot?.price
                    ? selectedSlot.price * (form.note || 1)
                    : 0}{" "}
                  ₹
                </span>
              </div>

              <div className="ticket-payable">
                <strong>Payable</strong>
                <span className="price orange">
                  {selectedSlot?.price
                    ? selectedSlot.price * (form.note || 1)
                    : 0}{" "}
                  ₹
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default BookingForm;
