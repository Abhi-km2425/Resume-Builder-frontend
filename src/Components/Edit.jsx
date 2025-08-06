import React from "react";
import { FaEdit } from "react-icons/fa";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { getAResumeAPI, updateResumeAPI } from "../service/allApi";
import { TiDelete } from "react-icons/ti";
import { toast } from "react-toastify";

export default function Edit({ editID ,setResumeData}) {
  console.log(editID);

  const [editResumeData, seteditResumeData] = useState({
    name: "",
    jobTitile: "",
    location: "",
    email: "",
    phoneNumber: "",
    github: "",
    linkedin: "",
    portfolio: "",
    courseName: "",
    college: "",
    university: "",
    year: "",
    jobRole: "",
    company: "",
    companyLocation: "",
    duration: "",
    skills: [],
    summary: "",
    id: "",
  });

  //edit skill on modal
  const [editInputSkill, seteditInputSkill] = useState("");
  console.log(editInputSkill);

  //onclick event created inside button
  const addSkill = (addskill) => {
    console.log(addskill);
    if (!addskill) {
      toast.warning("alert addskill");
    } else {
      if (editResumeData.skills.includes(addskill)) {
        toast.warning("Skill already added");
      } else {
        seteditResumeData({
          ...editResumeData,
          skills: [...editResumeData.skills, addskill],
        });
      }
      seteditInputSkill("");
    }
  };

  //update resume
  const handleUpdate = async () => {
    try {
      const result = await updateResumeAPI(editID, editResumeData);
      console.log(result);
      setResumeData(result.data)
     
      
      handleClose()
    } catch (error) {
      console.log(error);
    }
  };

  // const[editResume,seteditResume]

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
    getEditResume();
  };

  const getEditResume = async () => {
    try {
      const result = await getAResumeAPI(editID);
      console.log(result);
      seteditResumeData(result.data);
    } catch (error) {
      console.log(error);
    }
  };
  console.log(editResumeData);

  //deleteskill button onclick
  const handleDeleteSkill = (deleteskill) => {
    console.log("deleted fn", deleteskill);
    seteditResumeData({
      ...editResumeData,
      skills: editResumeData.skills.filter((item) => item !== deleteskill),
    });
  };

  return (
    <>
      {/* <button className="btn fs-4"></button> */}

      <Button variant="primary" onClick={handleShow}>
        <FaEdit />
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Resume Edit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h2>Personal Details</h2>

          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Full Name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.name}
                onChange={(e) =>
                  seteditResumeData({ ...editResumeData, name: e.target.value })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Job Title"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.jobTitile}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    jobTitile: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Location"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.location}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    location: e.target.value,
                  })
                }
              />
            </Grid>
          </Grid>

          {/*
           */}

          <h2>Contact Details</h2>

          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Email"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.email}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    email: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Phone Number"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.phoneNumber}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    phoneNumber: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Github Profile Link"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.github}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    github: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Linkedin Profile Link"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.linkedin}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    linkedin: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Portfolio Link"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.portfolio}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    portfolio: e.target.value,
                  })
                }
              />
            </Grid>
          </Grid>
          {/*  */}

          <h2>Educational Details</h2>

          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Course Name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.courseName}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    courseName: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="College Name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.college}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    college: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="University"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.university}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    university: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Year of Passout"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.year}
                onChange={(e) =>
                  seteditResumeData({ ...editResumeData, year: e.target.value })
                }
              />
            </Grid>
          </Grid>
          {/*  */}

          <h2>Professional Details</h2>

          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Job or Intership"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.jobRole}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    jobRole: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Company Name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.company}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    company: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Location"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.companyLocation}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    companyLocation: e.target.value,
                  })
                }
              />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Duration"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editResumeData?.duration}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    duration: e.target.value,
                  })
                }
              />
            </Grid>
          </Grid>
          {/*  */}

          <h2>Skills and Certification</h2>

          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Add Skills"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editInputSkill}
                onChange={(e) => seteditInputSkill(e.target.value)}
              />
            </Grid>

            <Button   onClick={() => addSkill(editInputSkill)}
            variant="outlined">Add +</Button>

            <div className="mt-3">
              <h5>Selected Skills :</h5>
              <div className="">
                {editResumeData?.skills.map((item) => (
                  <span className="btn btn-primary mb-3 me-3">
                    {item}
                    <Button
                      onClick={() => handleDeleteSkill(item)}
                      className="btn btn-primary ms-3 me-2"
                      variant="outlined"
                    >
                      <TiDelete />
                    </Button>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="h3">Added Skills</h3>
            </div>
          </Grid>

          {/*  */}

          <h2>Professional Details</h2>

          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Write a short summary of your self"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                rows={6}
                value={editResumeData?.summary}
                onChange={(e) =>
                  seteditResumeData({
                    ...editResumeData,
                    summary: e.target.value,
                  })
                }
              />
            </Grid>
          </Grid>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-danger" onClick={handleClose}>
            Close
          </button>
          <button onClick={handleUpdate} className="btn btn-primary">
            Update
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
