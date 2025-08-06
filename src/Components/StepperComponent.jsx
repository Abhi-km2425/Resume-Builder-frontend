import React, { useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { TiDelete } from "react-icons/ti";
import { addResumeAPI } from "../service/allApi";
import { duration } from "@mui/material";
import { toast } from "react-toastify";
const steps = [
  "Basic Information",
  "Contact Details",
  "Education details",
  "Work Experience",
  "Skills & Certifications",
  "Review & Submit",
];

function StepperComponent({ resumeData, setResumeData,setISFinished,setEditId }) {
  console.log(resumeData);

  const {
    skills,
    name,
    jobTitile,
    location,
    email,
    phoneNumber,
    github,
    linkedin,
    portfolio,
    courseName,
    college,
    university,
    year,
    jobRole,
    company,
    companyLocation,
    duration,
    summary,
  } = resumeData; //destructure
  console.log(skills);

  //state created for skill
  const [inputSkill, setInputSkill] = useState();
  console.log(inputSkill);

  //suggestion
  const suggestion = [
    "REACT",
    "HTML",
    "CSS",
    "ANGULAR",
    "JAVASCRIPT",
    "MERN",
    "MEAN",
  ];

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  //onclick event created inside button
  const addSkill = (addskill) => {
    console.log(addskill);
    if (!addskill) {
      toast.warning("alert addskill");
    } else {
      if (skills.includes(addskill)) {
        toast.warning("Skill already added");
      } else {
        setResumeData({
          ...resumeData,
          skills: [...skills, addskill.toUpperCase()],
        });
      }
      setInputSkill("");
    }
  };

  //deleteskill button onclick
  const handleDeleteSkill = (deleteskill) => {
    console.log("deleted fn", deleteskill);
    setResumeData({
      ...resumeData,
      skills: skills.filter((item) => item !== deleteskill),
    });
  };

  //apicalling
  const handleResumeSubmit = async () => {
    if (
      !skills ||
      !name ||
      !jobTitile ||
      !location ||
      !email ||
      !phoneNumber ||
      !github ||
      !linkedin ||
      !portfolio ||
      !courseName ||
      !college ||
      !university ||
      !year ||
      !jobRole ||
      !company ||
      !companyLocation ||
      !duration ||
      !summary
    ) {
      toast.info("Fill the form completely");
    } else {
      try {
        const result = await addResumeAPI(resumeData);
        console.log(result);
        setEditId(result.data.id)
        if (result.status > 200 && result.status < 300) {
          toast.success("resueme added succesfully");
          setISFinished(true);
        } else {
          toast.warning("failed to add resume,path missmatch");
        }
      } catch (error) {
        console.log(`server error${error}`);

        toast.error("server error try agin later");
      }
    }
  };

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
    setResumeData({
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
    });
  };

  const RenderStepperContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <h2>Personal Details</h2>

            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  value={resumeData.name}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, name: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Full Name"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.jobTitile}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, jobTitile: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Job Title"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.location}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, location: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Location"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 1:
        return (
          <>
            <h2>Contact Details</h2>

            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  value={resumeData.email}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, email: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Email"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.phoneNumber}
                  onChange={(e) =>
                    setResumeData({
                      ...resumeData,
                      phoneNumber: e.target.value,
                    })
                  }
                  id="standard-multiline-flexible"
                  label="Phone Number"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.github}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, github: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Github Profile Link"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.linkedin}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, linkedin: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Linkedin Profile Link"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.portfolio}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, portfolio: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Portfolio Link"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );

      case 2:
        return (
          <>
            <h2>Educational Details</h2>

            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  value={resumeData.courseName}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, courseName: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Course Name"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.college}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, college: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="College Name"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.university}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, university: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="University"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.year}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, year: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Year of Passout"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 3:
        return (
          <>
            <h2>Professional Details</h2>

            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  value={resumeData.jobRole}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, jobRole: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Job or Intership"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.company}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, company: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Company Name"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.companyLocation}
                  onChange={(e) =>
                    setResumeData({
                      ...resumeData,
                      companyLocation: e.target.value,
                    })
                  }
                  id="standard-multiline-flexible"
                  label="Location"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  value={resumeData.duration}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, duration: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Duration"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 4:
        return (
          <>
            <h2>Skills and Certification</h2>

            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  value={inputSkill || ""}
                  onChange={(e) => setInputSkill(e.target.value)}
                  id="standard-multiline-flexible"
                  label="Add Skills"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>

              <Button
                onClick={() => addSkill(inputSkill)}
                className="mt-3"
                variant="outlined"
              >
                Add +
              </Button>

              <div className="mt-3">
                <h5>Suggestions :</h5>
                <div className="">
                  {suggestion?.map((item) => (
                    <Button
                      key={item}
                      onClick={() => addSkill(item)}
                      className="mt-3 me-3"
                      variant="outlined"
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="h3">Added Skills</h3>
                {skills?.map((item) => (
                  <span className="btn btn-primary mb-3 me-3" key={item}>
                    {item}
                    <button
                      className="ms-2 btn btn-primary"
                      onClick={() => handleDeleteSkill(item)}
                    >
                      <TiDelete />
                    </button>
                  </span>
                ))}
              </div>
            </Grid>
          </>
        );

      case 5:
        return (
          <>
            <h2>Professional Details</h2>

            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  value={resumeData.summary}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, summary: e.target.value })
                  }
                  id="standard-multiline-flexible"
                  label="Write a short summary of your self"
                  multiline
                  maxRows={4}
                  variant="standard"
                  fullWidth
                  rows={6}
                />
              </Grid>
            </Grid>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Box sx={{ width: "100%", minHeight: "60vh" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            // if (isStepOptional(index)) {
            //   labelProps.optional = (
            //     <Typography variant="caption">Optional</Typography>
            //   );
            // }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button onClick={handleReset}>Reset</Button>
              <Button onClick={handleResumeSubmit}>AddResume</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            {RenderStepperContent(activeStep)}
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>

              <Box sx={{ flex: "1 1 auto" }} />
              {/* {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )} */}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? "Finish" : "Next"}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </>
  );
}

export default StepperComponent;
