import React from "react";
import './Home.css'
import { Container, Typography } from "@mui/material";
import { TbBrandPagekit } from "react-icons/tb";
import { Link } from "react-router-dom";
import { Col, Row } from "react-bootstrap";

const Home = () => {
  return (
    <div>
      <section
        id="bg"
        className="d-flex justify-content-center align-items-center"
      >
        <div className="box rounded border ">
          <Typography variant="h4" className="text-center mt-5 text-light">
            Designed to get hired.
            <TbBrandPagekit />
          </Typography>
          <Typography variant="h5" className="text-center mt-2">
            your skill, your story,your next job- all in one.
          </Typography>
          <div className="text-center">
            <Link to={"/resumegen"} className="btn btn-primary mt-3 p-2 fs-5 ">
              make your resume
            </Link>
          </div>
        </div>
      </section>

      <div>
        <Typography variant="h3" className="text-center mt-5">
          Tools
        </Typography>
      </div>
      <section className="py-5 bg-light">
        {" "}
        <Container>
          {" "}
          <Row className="align-items-center">
            {" "}
            <Col md={6}>
              {" "}
              <div>
                {" "}
                <Typography variant="h4">Resume</Typography>{" "}
                <Typography variant="h6">
                  {" "}
                  Create unlimited new resumes and easily edit them afterwards{" "}
                </Typography>{" "}
                <Typography variant="h4">Cover Letter</Typography>{" "}
                <Typography variant="h6">
                  {" "}
                  Easily write professional cover letters{" "}
                </Typography>{" "}
                <Typography variant="h4">Jobs</Typography>{" "}
                <Typography variant="h6">
                  {" "}
                  Automatically receive new and relevant job positions{" "}
                </Typography>{" "}
                <Typography variant="h4">Application</Typography>{" "}
                <Typography variant="h6">
                  {" "}
                  Effortlessly manage and track your job applications in an
                  organized manner{" "}
                </Typography>{" "}
              </div>{" "}
            </Col>{" "}
            <Col md={6} className="text-center">
              {" "}
              <img
                className="img-fluid"
                src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
                alt="Resume Builder"
              />{" "}
            </Col>{" "}
          </Row>{" "}
        </Container>{" "}
      </section>
      <section id="bg2"></section>
      <section>
        <div className="text-center mt-4">
          <Typography variant="h3">Testimony</Typography>
        </div>
        <div className="d-flex justify-content-center gap-5 mt-4 mx-5">
          <div>
            <Typography variant="h4">
              Trusted by profesionals worldwide
            </Typography>
            <br />
            <Typography variant="p">
              At Livecareer, we don't just help you create resume- we help you
              land the job. whether yoiu ara a seasoned proffesional or just
              starting out,our tools are designed to get results.
            </Typography>
            <br />
            <br />
            <Typography variant="p">
              in fact, users who used LiveCareer reported getting hired an
              average of 48 days faster. join thousends of job -seekres who 
            </Typography>
          </div>
          <div>
            <div className="d-flex gap-5 ">
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
            </div>
            <div className="d-flex gap-5 mt-4">
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
            </div>
            <div className="d-flex gap-5 mt-4 mb-4">
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                alt=""
              />
              <img
                src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
