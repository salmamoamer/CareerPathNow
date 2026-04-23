import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./courses.css";
import Banner from "../Components/Banner/Banner";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5232/api/Courses")
      .then((response) => response.json())
      .then((data) => setCourses(data))
      .catch((error) => console.error("Error fetching courses:", error));
  }, []);

  const handleEnroll = (courseId) => {
    navigate(`/confirm/${courseId}`);
  };
  
  return (
    <div>
      <Banner title="Courses" smtitle="Courses" />
      <div className="course container">
        <div className="courses-container">
          <div className="sidebar">
            <h2>Courses List</h2>
            <ul>
              {courses.map((course) => (
                <li key={course.id} className="course-list-item">
                  <label>
                    <input
                      type="radio"
                      name="course"
                      value={course.id}
                      onChange={() => setSelectedCourse(course.id)}
                      checked={selectedCourse === course.id}
                    />
                    {course.title}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="courses-grid">
            {courses
              .filter((course) => selectedCourse === null || course.id === selectedCourse)
              .map((course) => (
                <div key={course.id} className="course-card">
                  <img src={course.image} alt={course.title} className="course-image" />
                  <div className="course-content">
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <p>Price: {course.price}</p>
                    <p>Start Date: {course.startDate}</p>
                    <button className="enroll-btn" onClick={() => handleEnroll(course.id)}>
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
        {selectedCourse !== null && (
          <div className="reset-container">
            <button className="reset-btn" onClick={() => setSelectedCourse(null)}>
              Show All Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
