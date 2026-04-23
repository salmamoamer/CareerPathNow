import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import Banner from "../Components/Banner/Banner";
import "./Confirm.css";

const Confirm = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
  });

  useEffect(() => {
    fetch(`http://localhost:5232/api/Courses/${id}`)
      .then((response) => response.json())
      .then((data) => setCourse(data))
      .catch((error) => console.error("Error fetching course details:", error));
  }, [id]);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.city) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill in all fields!",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }
    
    
    const enrollmentData = {
      name: formData.name,
      phone: formData.phone,
      city: formData.city,
      courseId: course.id,
    };

    fetch("http://localhost:5232/api/CourseEnrollments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "accept": "text/plain",
      },
      body: JSON.stringify(enrollmentData),
    })
      .then((response) => {
        if (response.ok) {
          Swal.fire({
            title: "Success!",
            text: `You have successfully enrolled in ${course.title}.`,
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
            position: "center",
            toast: true,
            showClass: {
              popup: "animate__animated animate__slideInDown"
            },
            hideClass: {
              popup: "animate__animated animate__fadeOutUp"
            }
          });
        } else {
          throw new Error("Failed to enroll");
        }
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong! Please try again later.",
          showConfirmButton: false,
          timer: 2000,
        });
        console.error("Error enrolling in course:", error);
      });
  };
    
  if (!course) {
    return <h2>Course not found!</h2>;
  }

  return (
    <motion.div
      className="confirm-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Banner title="Confirm" smtitle="Confirm Page" />
      
      <motion.div
        className="confirm-container"
        style={{ marginTop: "20px", display: "flex", gap: "40px", alignItems: "flex-start" }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="form-section" style={{ flex: 1 }}>
          <h2>Confirm Enrollment in {course.title}</h2>
          <form onSubmit={handleSubmit} className="confirm-form">
            <div className="form-group">
              <label>Full Name:</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Telephone No:</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>City:</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Course Price:</label>
              <input type="text" value={course.price} disabled />
            </div>
            <div className="form-group">
              <label>Start Date:</label>
              <input type="text" value={course.startDate} disabled />
            </div>
            <motion.button
              type="submit"
              className="confirm-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Confirm
            </motion.button>
          </form>
        </div>
        
       
      </motion.div>
      <motion.div 
          className="course-description-container" 
          style={{ flex: 1, background: "#f9f9f9", padding: "20px", borderRadius: "10px" }}
          initial={{ opacity: 0, x: 100, y: 50 }}
          animate={{ opacity: 1, x: 1, y: 2 }}
          transition={{ duration: 2 }}
        >
          <h3>About {course.title}</h3>
          <p>{course.description}</p>
          
        </motion.div>
    </motion.div>
  );
};

export default Confirm;
