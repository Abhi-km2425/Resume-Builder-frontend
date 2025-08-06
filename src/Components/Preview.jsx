import React from "react";
import { Divider } from "@mui/material";
import Edit from "./Edit";
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { Link } from "react-router";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Preview({ resumeData, editID, setResumeData, isFinished }) {
  console.log(resumeData);

  //pdf download
  const downloadPdf = async () => {
    const input = document.getElementById("result"); //to get the id
    const canvas = await html2canvas(input, { scale: 2 }); //convert the selected html to canvas
    const imgData = canvas.toDataURL("image/png");

    //create pdf
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfheight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "png", 0, 0, pdfWidth, pdfheight);
    pdf.save("resumeData.pdf");
  };

  return (
    <>
      <div className="d-flex justify-content-end gap-4 pe-5">

       { isFinished &&
          <div>
          <button onClick={downloadPdf} className="btn btn-primary fs-4 me-3">
            <FaFileDownload />
          </button>
          <Edit editID={editID} setResumeData={setResumeData} />
       </div>
       
       }
    

        <button className="btn btn-primary fs-4">
          <Link to="/history" style={{ color: "white" }}>
            <FaHistory />
          </Link>
        </button>
       <Link to="/"> <button  className="btn btn-primary fs-6">Back</button></Link>
      </div>

      <div id="result" className="mx-5 my-3 shadow px-5 pb-5">
        <div className="text-center">
          <h2 className="pt-3">{resumeData?.name || "Name"}</h2>
          <span className="pt-2 text-primary">{resumeData?.jobTitile}</span>
        </div>
        <div className="text-center mt-2">
          <h6>
            {resumeData?.phoneNumber} | {resumeData?.email} |{" "}
            {resumeData?.location}
          </h6>
        </div>
        <div className="mt-2 text-center">
          <a className="me-3 ms-3" href="">
            {resumeData?.github}
          </a>{" "}
          |
          <a className="me-3 ms-3" href="">
            {resumeData?.linkedin}
          </a>{" "}
          |
          <a className="me-3 ms-3" href="">
            {resumeData?.portfolio}
          </a>
        </div>
        <div className="mt-3">
          <Divider>Summary</Divider>
          <p style={{ textAlign: "justify" }}>{resumeData?.summary || ""}</p>
        </div>

        <div className="mt-3 text-center">
          <Divider>Education</Divider>
          <h6 className="mt-2">{resumeData?.courseName}</h6>
          <h6>
            {resumeData?.college} | {resumeData?.university} |{" "}
            {resumeData?.year}
          </h6>
        </div>

        <div className="mt-3 text-center">
          <Divider>Professional Experience</Divider>
          <h6 className="mt-2">{resumeData?.jobRole}</h6>
          <h6>
            {resumeData?.company} | {resumeData?.companyLocation} |{" "}
            {resumeData?.duration}
          </h6>
        </div>
        <div className="mt-3 text-center">
          <Divider>Skills</Divider>

          <div className="m-2">
            {resumeData.skills?.length > 0
              ? resumeData.skills.map((item, i) => (
                  <span className="btn btn-primary mb-3 me-3" key={i}>
                    {item}
                  </span>
                ))
              : ""}
          </div>
        </div>
      </div>
    </>
  );
}

export default Preview;
