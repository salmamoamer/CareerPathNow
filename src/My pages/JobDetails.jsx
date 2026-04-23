import React, { useEffect, useState } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import "./JobDetails.css";
import Banner from "../Components/Banner/Banner";
import { Accordion, Card } from "react-bootstrap";
import Swal from 'sweetalert2';

const JobDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const message = location.state?.message;
  const [job, setJob] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5232/api/Jobs/${id}`)
      .then((response) => response.json())
      .then((data) => setJob(data))
      .catch((error) => console.error("Error fetching job details:", error));
  }, [id]);

  const handleApplyClick = () => {
    Swal.fire({
      title: 'Apply for this job?',
      text: "Do you want to continue to the application form?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, apply!',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        navigate('/signup', { state: { jobId: job.id } });
      }
    });
  };

  if (!job) {
    return <div>Job not found.</div>;
  }

  return (
    <div>
      <Banner title="Job Details" smtitle="job details" />
      <div className="container p-3">
        <h2>{job.title}</h2>

        {message && <p className="alert alert-success">{message}</p>}

        <Accordion defaultActiveKey="0">
          <Card>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Job Description</Accordion.Header>
              <Accordion.Body>
                <p><strong>Description:</strong> {job.description}</p>
                <p><strong>Job Type:</strong> {job.jobType}</p>
                <p><strong>Education:</strong> {job.education}</p>
                <p><strong>Salary:</strong> {job.salary}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Experience Required:</strong> {job.experience}</p>
                <p><strong>Training:</strong> {job.training}</p>
              </Accordion.Body>
            </Accordion.Item>
          </Card>
        </Accordion>

        <Link to="/employee" className="btn btn-warning mt-4">
          ← Back to Jobs
        </Link>

        <button
          onClick={handleApplyClick}
          className="btn btn-info mt-4 ms-3"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobDetail;
