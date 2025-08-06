// src/layouts/AdminLayout.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./AdminPage.css";

const AdminLayout = ({ children }) => {
  const location = useLocation();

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

      {/* Right side content */}
      <div className="admin-left">
        {location.pathname === "/administrator" && (
          <h1 className="admin-heading">Administrator Panel</h1>
        )}
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
