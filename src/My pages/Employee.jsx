import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Employee.css";
import Banner from "../Components/Banner/Banner";

const Employee = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5232/api/Jobs")
      .then((response) => response.json())
      .then((data) => setJobs(data))
      .catch((error) => console.error("Error fetching jobs:", error));
  }, []);

  return (
    <div >
    
      <div className="image-header">
        <Banner title="Employee" smtitle="employee" />
        
      </div>

      
      <div className="container">
      <div className="row">
      <h2 className="mt-4 p-3">Available Jobs</h2>
        {jobs.map((job) => (
          <div className="col-md-4 mb-4" key={job.id}>
            <div className="job-card p-4 border">
              <h4>{job.title}</h4>
              <Link to={`/job/${job.id}`} className="btn btn-primary mt-3">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
      </div>

     
    </div>
  );
};

export default Employee;
