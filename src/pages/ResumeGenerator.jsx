import { Typography } from "@mui/material";
import React from "react";
import "./resume.css";
import { LuPanelLeftClose } from "react-icons/lu";
import { FaDownload } from "react-icons/fa";
import { Link } from "react-router-dom";



const ResumeGenerator = () => {
  return (
   <section className="resume-section">
      <div className="text-center mb-5 mt-5">
        <Typography variant="h4" className="main-heading">
          Create a job-winning Resume in minutes
        </Typography>
      </div>

      <div className="d-flex justify-content-evenly flex-wrap gap-4 mb-4">
        <div className="box text-center">
          <Typography variant="h3" className="step-icon text-primary">
            <LuPanelLeftClose />
          </Typography>
          <Typography variant="h5">Add your information</Typography>
          <Typography variant="body1">
            Add pre-written examples to each section
          </Typography>
          <Typography variant="h6" className="step-label">Step 1</Typography>
        </div>

        <div className="box text-center">
          <Typography variant="h3" className="step-icon text-danger">
            <FaDownload />
          </Typography>
          <Typography variant="h5">Download your Resume</Typography>
          <Typography variant="body1">
            Download and start applying
          </Typography>
          <Typography variant="h6" className="step-label">Step 2</Typography>
        </div>
      </div>

      <div className="d-flex justify-content-center mt-5 mb-5">
      <Link to={"/form"} className="btn btn-primary btn-lg">LET'S START</Link>
      </div>
    </section>
  );
};

export default ResumeGenerator;
