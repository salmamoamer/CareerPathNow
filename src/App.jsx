import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Navbars from "./Components/Nav/Navbars";
import Footer from "./Components/Footer/Footer";
import Home from "./My pages/Home";
import About from "./My pages/About";
import Employee from "./My pages/Employee";
import JobDetail from "./My pages/JobDetails";
import Contact from "./My pages/Contact";
import SignUp from "./My pages/SignUp";
import Courses from "./My pages/Courses";
import Confirm from "./My pages/Confirm";
import Login from "./My pages/Login";

function AppContent() {
  const location = useLocation();
  const hideNavbarAndFooter = location.pathname === "/Login"; // التأكد من أن الصفحة هي login

  return (
    <>
      {!hideNavbarAndFooter && <Navbars />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/confirm/:id" element={<Confirm />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
      {!hideNavbarAndFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
