import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./AdminPage.css"; // Reuse existing CSS

function EventPage() {
  const location = useLocation();
  const [showTabs, setShowTabs] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [ticketType, setTicketType] = useState("");
  const [availability, setAvailability] = useState("unlimited");
  const [submittedEvents, setSubmittedEvents] = useState([]);
  const [saveMessage, setSaveMessage] = useState("");
  const [showSubmenu, setShowSubmenu] = useState(false); // Toggle for dropdown
  const [activeSection, setActiveSection] = useState("home");

  const toggleSubmenu = () => {
    setShowSubmenu(!showSubmenu);
  };

  const [formData, setFormData] = useState({
    ticketPrice: "",
    bookingEndDate: "",
    maxTicketsPerOrder: "",
    seatsCount: "",
    remainingSeats: "",
  });

  const initialEventData = {
    title: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
    image: null,
    bookingStart: "",
    bookingEnd: "",
  };
  const [eventData, setEventData] = useState(initialEventData);

  const [tickets, setTickets] = useState([
    {
      ticketType: "",
      ticketPrice: "",
      bookingEndDate: "",
      availability: "unlimited",
      maxTicketsPerOrder: "",
      seatsCount: "",
      remainingSeats: "",
    },
  ]);

  const handleAddTicket = () => {
    setTickets([
      ...tickets,
      {
        ticketType: "",
        ticketPrice: "",
        bookingEndDate: "",
        availability: "unlimited",
        maxTicketsPerOrder: "",
        seatsCount: "",
        remainingSeats: "",
      },
    ]);
  };

  //   const handleChange = (e) => {
  //     setFormData({ ...formData, [e.target.name]: e.target.value });
  //   };
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedTickets = [...tickets];
    updatedTickets[index][name] = value;
    setTickets(updatedTickets);
  };

  const handleRemoveTicket = (index) => {
    const updatedTickets = [...tickets];
    updatedTickets.splice(index, 1); // remove ticket at index
    setTickets(updatedTickets);
  };

  const handleAddClick = () => {
    setShowTabs((prev) => !prev);
    if (showTabs) {
      setEventData(initialEventData);
      setFormData({
        ticketPrice: "",
        bookingEndDate: "",
        maxTicketsPerOrder: "",
        seatsCount: "",
        remainingSeats: "",
      });
      setTicketType("");
      setAvailability("unlimited");
      setActiveTab("details");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("All Tickets:", tickets);
    // Save all ticket data here
    setSaveMessage("Tickets saved successfully!");
  };

  return (
    <div className="admin-wrapper">
      {/* Sidebar */}
      <div className="admin-right">
        <div className="sidebar">
          <ul>
            {/* Admin Dashboard */}
            <li
              className={
                location.pathname === "/administrator" ? "active-link" : ""
              }
              style={{ cursor: "pointer" }}
            >
              <i className="fa fa-home" style={{ marginRight: "8px" }}></i>
              <Link
                to="/administrator"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Admin Dashboard
              </Link>
            </li>

            {/* Event */}
            <li
              className={location.pathname === "/event" ? "active-link" : ""}
              style={{ cursor: "pointer" }}
            >
              <i className="fa fa-calendar" style={{ marginRight: "8px" }}></i>
              <Link
                to="/event"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Event
              </Link>
            </li>

            {/* Order */}
            <li
              className={location.pathname === "/order" ? "active-link" : ""}
              style={{ cursor: "pointer" }}
            >
              <i
                className="fa fa-shopping-cart"
                style={{ marginRight: "8px" }}
              ></i>
              <Link
                to="/order"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Order
              </Link>
            </li>

            {/* Attendees */}
            <li
              className={
                location.pathname === "/attendees" ? "active-link" : ""
              }
              style={{ cursor: "pointer" }}
            >
              <i className="fa fa-users" style={{ marginRight: "8px" }}></i>
              <Link
                to="/attendees"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Attendees
              </Link>
            </li>

            {/* User */}
            <li
              className={location.pathname === "/user" ? "active-link" : ""}
              style={{ cursor: "pointer" }}
            >
              <i
                className="fa fa-user-circle"
                style={{ marginRight: "8px" }}
              ></i>
              <Link
                to="/user"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                User
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Content */}
      <div className="admin-left">
        <h1>Event Management</h1>
        <hr />

        {/* {activeSection === "event" && !showTabs && (
          <button className="addbtn" onClick={handleAddClick}>
            <i className="fa fa-plus" style={{ marginRight: "5px" }}></i>
            Add Event
          </button>
        )} */}
        {!showTabs && (
          <button className="addbtn" onClick={handleAddClick}>
            <i className="fa fa-plus" style={{ marginRight: "5px" }}></i>
            Add Event
          </button>
        )}

        {activeSection === "event" && showTabs && (
          <button
            className="addbtn"
            onClick={() => {
              setShowTabs(false);
              setEventData(initialEventData);
              setFormData({
                ticketPrice: "",
                bookingEndDate: "",
                maxTicketsPerOrder: "",
                seatsCount: "",
                remainingSeats: "",
              });
              setTicketType("");
              setAvailability("unlimited");
              setActiveTab("details");
            }}
          >
            <i className="fa fa-times" style={{ marginRight: "5px" }}></i>
            Close
          </button>
        )}

        {/* {activeSection === "event" && !showTabs && (
          <div
            className="empty-state"
            style={{ marginTop: "30px", textAlign: "center", color: "#888" }}
          >
            <p>No event form open. Click "Add Event" to create a new event.</p>
          </div>
        )} */}
        {activeSection === "event" && !showTabs && (
          <>
            {submittedEvents.length === 0 ? (
              <div
                className="empty-state"
                style={{
                  marginTop: "30px",
                  textAlign: "center",
                  color: "#888",
                }}
              >
                <p>
                  No event form open. Click "Add Event" to create a new event.
                </p>
              </div>
            ) : (
              <div className="event-table" style={{ marginTop: "20px" }}>
                <h3>Submitted Events</h3>
                <table
                  className="event-data-table"
                  style={{ width: "100%", borderCollapse: "collapse" }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#f5f5f5" }}>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Event Title
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Event Location
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Start Date
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        End Date
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Booking Start
                      </th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                        Booking End
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedEvents.map((event, index) => (
                      <tr key={index}>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.title}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.location}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.startDate}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.endDate}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.bookingStart}
                        </td>
                        <td
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {event.bookingEnd}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Tabs */}
        {showTabs && (
          <div className="tabs-section">
            <div className="tab-headers">
              {/* <button
                className={activeTab === "details" ? "active-tab" : ""}
                onClick={() => setActiveTab("details")}
              >
                Event Details
              </button>
              <button
                className={activeTab === "ticket" ? "" : ""}
                onClick={() => setActiveTab("ticket")}
              >
                Ticket Types
              </button> */}
              <button
                className={activeTab === "details" ? "active-tab" : ""}
                onClick={() => setActiveTab("details")}
              >
                Event Details
              </button>

              <button
                className={activeTab === "ticket" ? "active-tab" : ""}
                onClick={() => setActiveTab("ticket")}
              >
                Ticket Types
              </button>
            </div>

            <div className="tab-content">
              {activeTab === "details" && (
                <div>
                  {/* <p>Event Details Form</p> */}
                  <div className="event-form-admin">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (
                          !eventData.title ||
                          !eventData.startDate ||
                          !eventData.endDate
                        ) {
                          alert("Please fill all required fields.");
                          return;
                        }

                        // Add current event to submitted list
                        setSubmittedEvents((prevEvents) => [
                          ...prevEvents,
                          eventData,
                        ]);

                        // Reset form and UI
                        setEventData(initialEventData);
                        setFormData({
                          ticketPrice: "",
                          bookingEndDate: "",
                          maxTicketsPerOrder: "",
                          seatsCount: "",
                          remainingSeats: "",
                        });
                        setTicketType("");
                        setAvailability("unlimited");
                        setActiveTab("details");
                        // setShowTabs(false);
                        setActiveTab("ticket");
                      }}
                    >
                      <div className="form-row">
                        <div className="form-field">
                          <label>Event Title*</label>
                          <input
                            type="text"
                            value={eventData.title}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                title: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label>Location</label>
                          <input
                            type="text"
                            value={eventData.location}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                location: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label>Start Date*</label>
                          <input
                            type="date"
                            value={eventData.startDate}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                startDate: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label>End Date*</label>
                          <input
                            type="date"
                            value={eventData.endDate}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                endDate: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label>Booking Start Date</label>
                          <input
                            type="date"
                            value={eventData.bookingStart}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                bookingStart: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="form-field">
                          <label>Booking End Date</label>
                          <input
                            type="date"
                            value={eventData.bookingEnd}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                bookingEnd: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label>Description</label>
                          <textarea
                            rows="2"
                            value={eventData.description}
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                description: e.target.value,
                              })
                            }
                          ></textarea>
                        </div>

                        <div className="form-field">
                          <label>Upload Image</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              setEventData({
                                ...eventData,
                                image: e.target.files[0],
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-actions">
                        <button type="submit" className="save-btn">
                          Next
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => setEventData(initialEventData)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {activeTab === "ticket" && (
                <div>
                  {/* Ticket Types Content */}
                  {/* <p>Event Tickets Type</p> */}

                  <form className="ticket-form" onSubmit={handleSubmit}>
                    {tickets.map((ticket, index) => (
                      <div
                        key={index}
                        style={{
                          position: "relative",
                          border: "1px solid #ccc",
                          padding: "15px",
                          marginBottom: "20px",
                          borderRadius: "8px",
                        }}
                      >
                        {/* ➖ Remove Button (Top Right) */}
                        <button
                          type="button"
                          onClick={() => handleRemoveTicket(index)}
                          style={{
                            position: "absolute",
                            top: "8px",
                            right: "8px", 
                            background: "#f37002",
                            color: "white",
                            border: "none",
                            borderRadius: "50%",
                            width: "25px",
                            height: "25px",
                            cursor: "pointer",
                            fontSize: "22px",
                            fontWeight: "bold",
                          }}
                          title="Remove Ticket"
                        >
                          &minus;
                        </button>

                        <div className="form-row">
                          <div className="form-field">
                            <label>Ticket Type</label>
                            <select
                              name="ticketType"
                              value={ticket.ticketType}
                              onChange={(e) => handleChange(index, e)}
                              required
                            >
                              <option value="">-- Select Type --</option>
                              <option value="free">Free</option>
                              <option value="silver">Silver</option>
                              <option value="gold">Gold</option>
                            </select>
                          </div>

                          <div className="form-field">
                            <label>Ticket Price</label>
                            <input
                              type="number"
                              name="ticketPrice"
                              value={ticket.ticketPrice}
                              onChange={(e) => handleChange(index, e)}
                              required
                            />
                          </div>

                          <div className="form-field">
                            <label>Booking End Date</label>
                            <input
                              type="date"
                              name="bookingEndDate"
                              value={ticket.bookingEndDate}
                              onChange={(e) => handleChange(index, e)}
                              required
                            />
                          </div>
                        </div>

                        <div className="form-row">
                          <div className="form-field">
                            <label>Seat Availability</label>
                            <select
                              name="availability"
                              value={ticket.availability}
                              onChange={(e) => handleChange(index, e)}
                            >
                              <option value="unlimited">Unlimited</option>
                              <option value="limited">Limited</option>
                            </select>
                          </div>

                          {(ticket.availability === "unlimited" ||
                            ticket.availability === "limited") && (
                            <div className="form-field">
                              <label>Maximum Tickets Per Order</label>
                              <input
                                type="number"
                                name="maxTicketsPerOrder"
                                value={ticket.maxTicketsPerOrder}
                                onChange={(e) => handleChange(index, e)}
                                required
                              />
                            </div>
                          )}

                          {ticket.availability === "limited" && (
                            <>
                              <div className="form-field">
                                <label>Seats Count</label>
                                <input
                                  type="number"
                                  name="seatsCount"
                                  value={ticket.seatsCount}
                                  onChange={(e) => handleChange(index, e)}
                                  required
                                />
                              </div>

                              <div className="form-field">
                                <label>Remaining Seats</label>
                                <input
                                  type="number"
                                  name="remainingSeats"
                                  value={ticket.remainingSeats}
                                  onChange={(e) => handleChange(index, e)}
                                  required
                                />
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    ))}

                    <div className="form-actions addticketrow">
                      <button
                        type="button"
                        className="add-ticketbtn"
                        onClick={handleAddTicket}
                      >
                        Add Ticket
                      </button>
                      <button type="submit" className="save-btn">
                        Save Ticket
                      </button>
                    </div>

                    {saveMessage && (
                      <div
                        className="success-message"
                        style={{ color: "green", marginBottom: "10px" }}
                      >
                        {saveMessage}
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventPage;
