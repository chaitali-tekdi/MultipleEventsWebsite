import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminPage from "./pages/AdminPage";
import EventPage from "./pages/EventPage";
import OrderPage from "./pages/OrderPage";
import UserPage from "./pages/UserPage";
import AttendeesPage from "./pages/AttendeesPage";
import Home from "./pages/Home";



import ConsentPage from "./pages/ConsentPage";
import DestinationDetail from "./pages/DestinationDetail";
import BookingForm from "./pages/BookingForm";
import PaymentPage from "./pages/PaymentPage";
import InvoicePage from "./pages/InvoicePage";
import AskQuestionPage from "./pages/AskQuestionPage";
import "@fortawesome/fontawesome-free/css/all.min.css";
import TestimonialSection from "./components/TestimonialSection";
import AboutUs from "./pages/AboutUs"; 
import EventsPage from "./pages/Events";
import TicketPrintPage from "./pages/TicketPrintPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/administrator" element={<AdminPage />} />

        <Route path="/event" element={<EventPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/attendees" element={<AttendeesPage />} />
        <Route path="/user" element={<UserPage />} />



        <Route path="/about" element={<AboutUs />} />

<Route path="/events" element={<EventsPage/>} />

        <Route path="/consent" element={<AskQuestionPage />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
        <Route path="/booking" element={<BookingForm />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/invoice" element={<InvoicePage />} />
        <Route path="/ask-question" element={<AskQuestionPage />} />
        <Route path="/ticket" element={<TicketPrintPage />} />
        
      </Routes>
    </Router>
  );
}

export default App;
