import { Divider, Typography } from "@mui/material";
import React, { useState } from "react";
import Swal from "sweetalert2";
import {
  deleteResumeApi,
  editResumeApi,
  getAllResumeApi,
} from "../services/AllApi";
import { useEffect } from "react";
import Preview from "../components/Preview";
import { MdDeleteSweep } from "react-icons/md";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { FaEdit } from "react-icons/fa";
import TextField from "@mui/material/TextField";

const History = () => {
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState({
    fullName: "",
    jobTitle: "",
    jobLocation: "",
    email: "",
    phNo: "",
    gitLink: "",
    linkedinLink: "",
    portfolioLink: "",
    courseName: "",
    collegeName: "",
    university: "",
    yop: "",
    jobName: "",
    companyName: "",
    companyLocation: "",
    jobDuration: "",
    skills: [],
    summary: "",
  });
  const [skillInput, setSkillInput] = useState("");

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    getResumeDatas();
  }, []);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };
  const addSkill = () => {
    if (skillInput != "") {
      if (editData.skills.includes(skillInput)) {
        alert("skill already added");
      } else {
        setEditData({ ...editData, skills: [...editData.skills, skillInput] });
      }
    }
  };

  const getResumeDatas = async () => {
    try {
      let apiResponse = await getAllResumeApi();
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "success!",
        text: "skill is already added",
        icon: "success",
      });
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteResumeApi(id);
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "success!",
          text: "successfully deleted",
          icon: "success",
        });
        getResumeDatas();
      } else {
        Swal.fire({
          title: "failed!",
          text: "somethimg wemntwrong while deleting",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "failed!",
        text: "something went wrong whike deleting resume data",
        icon: "error",
      });
    }
  };
  const onEditClick = async () => {
    try {
      let apiResponse = await editResumeApi(editData.id, editData);
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "success!",
          text: "successfully edited",
          icon: "success",
        });
        getResumeDatas();
        handleClose();
      } else {
        Swal.fire({
          title: "failed!",
          text: "something went wrong whike deleting resume data",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "failed!",
        text: "something went wrong whike deleting resume data",
        icon: "error",
      });
    }
  };

  return (
    <>
      <Typography variant="h3" className="text-center fw-bold my-3 ">
        HIstory
      </Typography>
      {data.length > 0 ? (
        <div className="row">
          {data.map((eachResume) => (
            <div className="col-6 text-center">
              <button
                className="btn btn-danger"
                onClick={() => onDeleteClick(eachResume.id)}
              >
                Delete <MdDeleteSweep />
              </button>
              <button
                className="btn btn-warning ms-3"
                onClick={() => {
                  setEditData(eachResume);
                  handleOpen();
                }}
              >
                edit <FaEdit />
              </button>
              <Preview resumeData={eachResume} isFromHistory={true} />
            </div>
          ))}
        </div>
      ) : (
        <Typography variant="h4" className="text-center fw-bold my-3 ">
          no resume added
        </Typography>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit resume
          </Typography>
          <div className="d-flex justify-content-between">
            <div>
              <TextField
                value={editData.fullName}
                onChange={(e) =>
                  setEditData({ ...editData, fullName: e.target.value })
                }
                id="standard-basic"
                label="full name"
                variant="standard"
              />
              <TextField
                value={editData.jobTitle}
                onChange={(e) =>
                  setEditData({ ...editData, jobTitle: e.target.value })
                }
                id="standard-basic"
                label="job title"
                variant="standard"
              />
              <TextField
                value={editData.jobLocation}
                onChange={(e) =>
                  setEditData({ ...editData, jobLocation: e.target.value })
                }
                id="standard-basic"
                label="location"
                variant="standard"
              />
              <TextField
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                id="standard-basic"
                label="email"
                variant="standard"
              />
              <TextField
                value={editData.phNo}
                onChange={(e) =>
                  setEditData({ ...editData, phNo: e.target.value })
                }
                id="standard-basic"
                label="phone number"
                variant="standard"
              />
              <TextField
                value={editData.gitLink}
                onChange={(e) =>
                  setEditData({ ...editData, gitLink: e.target.value })
                }
                id="standard-basic"
                label="github link"
                variant="standard"
              />
              <TextField
                value={editData.linkedinLink}
                onChange={(e) =>
                  setEditData({ ...editData, linkedinLink: e.target.value })
                }
                id="standard-basic"
                label="linkedin link"
                variant="standard"
              />
              <TextField
                value={editData.portfolioLink}
                onChange={(e) =>
                  setEditData({ ...editData, portfolioLink: e.target.value })
                }
                id="standard-basic"
                label="portfolio link"
                variant="standard"
              />
              <TextField
                value={editData.courseName}
                onChange={(e) =>
                  setEditData({ ...editData, courseName: e.target.value })
                }
                id="standard-basic"
                label="course name"
                variant="standard"
              />
            </div>
            <div>
              <TextField
                value={editData.collegeName}
                onChange={(e) =>
                  setEditData({ ...editData, collegeName: e.target.value })
                }
                id="standard-basic"
                label="college name"
                variant="standard"
              />
              <TextField
                value={editData.university}
                onChange={(e) =>
                  setEditData({ ...editData, university: e.target.value })
                }
                id="standard-basic"
                label="university"
                variant="standard"
              />
              <TextField
                value={editData.yop}
                onChange={(e) =>
                  setEditData({ ...editData, yop: e.target.value })
                }
                id="standard-basic"
                label="year of passout"
                variant="standard"
              />
              <TextField
                value={editData.jobName}
                onChange={(e) =>
                  setEditData({ ...editData, jobName: e.target.value })
                }
                id="standard-basic"
                label="job or internship"
                variant="standard"
              />
              <TextField
                value={editData.companyName}
                onChange={(e) =>
                  setEditData({ ...editData, companyName: e.target.value })
                }
                id="standard-basic"
                label="company name"
                variant="standard"
              />
              <TextField
                value={editData.jobLocation}
                onChange={(e) =>
                  setEditData({ ...editData, jobLocation: e.target.value })
                }
                id="standard-basic"
                label="location"
                variant="standard"
              />
              <TextField
                value={editData.jobDuration}
                onChange={(e) =>
                  setEditData({ ...editData, jobDuration: e.target.value })
                }
                id="standard-basic"
                label="duration"
                variant="standard"
              />

              <TextField
                value={editData.summary}
                onChange={(e) =>
                  setEditData({ ...editData, summary: e.target.value })
                }
                id="standard-basic"
                label="write a shot summary of yourself"
                variant="standard"
              />
              <Divider>skills</Divider>
              {editData.skills.map((eachSkill) => (
                <Button variant="outlined">{eachSkill}</Button>
              ))}
              <div className="d-flex">
                <TextField
                  onChange={(e) => setSkillInput(e.target.value)}
                  id="standard-basic"
                  label="skill"
                  variant="standard"
                />
                <Button onClick={addSkill} variant="contained">
                  add skill
                </Button>
              </div>
            </div>
          </div>
          <div>
            <Button onClick={handleClose} variant="outlined">
              cancel
            </Button>
            <Button onClick={onEditClick} className="ms-3" variant="contained">
              edit
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default History;
