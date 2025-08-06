import React, { use } from 'react'
import StepperComponent from '../Components/StepperComponent'
import Preview from '../Components/Preview'
import { useState } from 'react'

function Form() {
  const [resumeData,setResumeData]=useState({
    name:"",
    jobTitile:"",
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
  })


  const[isFinished,setISFinished]=useState(false)

  const [editID,setEditId]=useState()



  return (
    <>
        <div className="container mt-5">
          {
            isFinished?
            <div className="row">
              <div className="col-3"></div>
              <div className="col-md-6">
                <Preview isFinished={isFinished} resumeData={resumeData} editID={editID} setResumeData={setResumeData}/> 
              </div>
              <div className="col-3"></div>
            </div>
            :
             <div class="row">
                <div className="col md-6">
                    <StepperComponent resumeData={resumeData} setResumeData={setResumeData} setISFinished={setISFinished} setEditId={setEditId} />        
                </div>
                 <div className="col md-6">
                    <Preview resumeData={resumeData} isFinished={isFinished}/>        
                </div>
           </div>
            
       
          }
           </div>
          
    </>
  )
}

export default Form

