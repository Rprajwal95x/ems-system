import "./App.css";
import AddEmployee from "./AddEmployee";
import ViewEmployee from "./ViewEmployee";
import EmployeeDashboard from "./EmployeeDashboard";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import RegisterUser from "./RegisterUser";
import AdminDashboard from "./AdminDashboard";
import Navbar from "./Navbar";
import EmpNav from "./EmpNav";
import HomeNavbar from "./HomeNavbar";

import { BrowserRouter, Route, Routes, useLocation, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Leaveapplication from "./Leaveapplication";
import ViewLeaveStatus from "./ViewLeaveStatus";
import UpdateLeavestusts from "./UpdateLeavestusts";

function AppContent() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("userinfo")));
  const [loggedin, setLoggedin] = useState(!!localStorage.getItem("userinfo"));
  const location = useLocation();

  // Sync user state on login/logout
  useEffect(() => {
    const syncUser = () => {
      const storedUser = JSON.parse(localStorage.getItem("userinfo"));
      setUser(storedUser);
      setLoggedin(!!storedUser);
    };
    window.addEventListener("userChanged", syncUser);
    return () => window.removeEventListener("userChanged", syncUser);
  }, []);

  const hideNavbar = location.pathname === "/login";

  return (
    <>
      {/* Show HomeNavbar only if not logged in */}
      {!loggedin && !hideNavbar && <HomeNavbar />}

      {/* Show role-based navbar if logged in */}
      {!hideNavbar && loggedin && user?.role === "ADMIN" && <Navbar />}
      {!hideNavbar && loggedin && user?.role === "EMPLOYEE" && <EmpNav />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<RegisterUser />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/view-employee" element={<ViewEmployee />} />
        <Route path="/updateadmin" element={<UpdateLeavestusts />} />

        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        <Route path="/levave" element={<Leaveapplication />} />
        <Route path="/Viewstutus" element={<ViewLeaveStatus />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
