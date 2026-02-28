import React from "react";
import BorrowerDashboard from "./roles/BorrowerDashboard";
import LenderDashboard from "./roles/LenderDashboard";
import AdminDashboard from "./roles/AdminDashboard";

export default function Dashboard() {
  const role = localStorage.getItem("role");

  if (!role) {
    return <h2 style={{ color: "white" }}>No role found. Please login.</h2>;
  }

  if (role === "BORROWER") {
    return <BorrowerDashboard />;
  }

  if (role === "LENDER") {
    return <LenderDashboard />;
  }

  if (role === "ADMIN") {
    return <AdminDashboard />;
  }

  return <h2 style={{ color: "white" }}>Invalid role</h2>;
}
