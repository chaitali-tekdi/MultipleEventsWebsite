import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./TicketPrintPage.css";
import qrImg from "../assets/qr.png";
import "@fortawesome/fontawesome-free/css/all.min.css";

function TicketPrintPage() {
  const { state } = useLocation();
  

  if (!state) return <p>Invalid Ticket</p>;

  const {
    name,
    img,
    date,
    location,
    hours,
    tickets,
    vehicle,
    firstName,
    lastName,
    phone,
    email,
    selectedSlot,
  } = state;

  return (
    <>
      <Navbar customBg="bgnavbar" />
      <div className="ticket-container main-container tpcontainer">
        <div className="ticket-box1">
          {/* QR Code */}
          <div className="qr-box">
            <img src={qrImg} alt="QR Code" className="qr-image" />
          </div>

          {/* Ticket Info */}
          <div className="ticket-content">
            <p className="entry-text">ENTRY TICKET</p>
            <h2 className="ticket-title">{name}</h2>
            <p className="ticket-subtitle">
              {date}, {selectedSlot?.label} ({hours})
            </p>
            <p className="ticket-name">
              {firstName} {lastName}
            </p>
            <p className="ticket-vehicle">{vehicle}</p>
          </div>

          <div className="btns-icons-note">
            {/* Buttons */}
            <div className="ticket-actions">
              <button className="ticket-btn" onClick={() => window.print()}>
                Print
              </button>
              <button className="ticket-btn">Save</button>
            </div>

            {/* Share */}
            <div class="ticket-share">
              <a
                href="mailto:?subject=Sinhagad%20Fort%20Ticket&body=Here%20is%20your%20ticket%20for%20Sinhagad%20Fort."
                target="_blank"
                title="Send Email"
                rel="noopener noreferrer"
              >
                <i className="fas fa-envelope"></i>
              </a>
              <a
                href="https://wa.me/?text=Here%20is%20your%20ticket%20for%20Sinhagad%20Fort.%20Please%20find%20attached%20or%20refer%20to%20the%20QR%20code."
                target="_blank"
                title="Share on WhatsApp"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
            {/* Note */}
            <p className="ticket-note">
              Note: This ticket serves as your entry pass. Kindly print and
              present it at the location.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default TicketPrintPage;
