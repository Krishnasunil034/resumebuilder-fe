import { Box, Button, Container, Divider, Typography } from "@mui/material";
import React, { useEffect } from "react";
import Paper from "@mui/material/Paper";
import { FaDownload } from "react-icons/fa";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const Preview = ({ resumeData, isFinishClicked,isFromHistory }) => {

  console.log(resumeData)

useEffect(()=>{
  if(isFinishClicked){
    onDownLoadClick()
  }
},[isFinishClicked])

  const onDownLoadClick = async () => {
    //get paper elemnt using dom method
    let element = document.getElementById(
      resumeData.id ? resumeData.id : "paperEL"
    );
    //creates a canvas (image) of that element, htmlcanvas return a promise so handled it with async await - scale 2 is for increasing the resolution of the image
    let canvas = await html2canvas(element, { scale: 2 });
    //converts that image into base64png
    let imageData = canvas.toDataURL("image/png");
    console.log(imageData);

    let pdf = new jsPDF("p", "mm", "a4");
    //a4 size width
    let pdfWidth = pdf.internal.pageSize.getWidth();

    let pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    //imageData,imagetype, mx,my,width,height
    pdf.addImage(imageData, "png", "0", "0", pdfWidth, pdfHeight);

    pdf.save("resume.pdf");
  };
  return (
    <>
      <Container>
        <Box>
          {isFinishClicked && (
            <button onClick={onDownLoadClick} className="btn">
              Download resume
              <FaDownload />
            </button>
          )}
          {
            isFromHistory && 
            <button onClick={onDownLoadClick} className="btn">
              Download resume
              <FaDownload />
            </button>
          }
        </Box>
        <Paper
          id={resumeData.id ? resumeData.id : "paperEL"}
          className="p-5 text-center"
          elevation={12}
        >
          <Typography variant="h5">{resumeData.fullName}</Typography>
          <Typography color="blue">{resumeData.jobTitle}</Typography>
          <Typography>
            {resumeData.phNo} | {resumeData.email} | {resumeData.jobLocation}
          </Typography>
          <Typography>
            <a href={resumeData.gitLink} target="_blank">
              {resumeData.gitLink}
            </a>
            |
            <a href={resumeData.linkedinLink} target="_blank">
              {resumeData.linkedinLink}
            </a>
            |
            <a href={resumeData.portfolioLink} target="_blank">
              {resumeData.portfolioLink}
            </a>
          </Typography>
          <Divider className="mt-3">
            <Typography variant="h6">summary</Typography>
            </Divider>
            <Typography variant="h5">{resumeData.summary}</Typography>
          
          <Divider className="mt-3">
            <Typography variant="h6">Education</Typography>
              </Divider>
            <Typography variant="h5">{resumeData.courseName}</Typography>
            <Typography variant="h5">
              {resumeData.collegeName}|{resumeData.university}|{resumeData.yop}
            </Typography>
        
          <Divider className="mt-3">
            <Typography variant="h6">professional experience</Typography>
            </Divider>
            <Typography variant="h5">{resumeData.jobName}</Typography>
            <Typography variant="h5">
              {resumeData.companyName}|{resumeData.companyLocation}|
              {resumeData.jobDuration}
            </Typography>
          
          <Divider className="mt-3">
            <Typography variant="h6">skills</Typography>
          </Divider>
          {resumeData.skills.length > 0 && (
            <Box className="d-flex gap-3 mt-4">
              {resumeData.skills.map((eachSkill) => (
                <Button variant="outlined">{eachSkill}</Button>
              ))}
            </Box>
          )}
        </Paper>
      </Container>
    </>
  );
};

export default Preview;
