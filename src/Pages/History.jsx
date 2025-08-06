import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router";
import { deleteResumeAPI, getAllResumeAPI } from "../service/allApi";
import { MdDelete } from "react-icons/md";

function History() {
  const [resumeData, setResumeData] = useState([]);

  //api call
  const getResume = async () => {
    const result = await getAllResumeAPI();
    console.log(result);
    setResumeData(result.data);
  };
  console.log(resumeData);

  useEffect(() => {
    getResume();
  }, []);



  //delete resume
  const handleDeleteResume=async(id)=>{
    try{
      const result=await deleteResumeAPI(id)
      console.log(result);
      getResume()
      
    }catch(error){
      console.log(error);
      
    }


    // console.log(id);
    
  }

  return (
    <div className="py-3 container">
      <h1 className="text-center py-4">Resume Downloaded History</h1>

      <div className="d-flex justify-content-end me-3">
        <Link to="/">
          <button className="btn btn-primary">BACK</button>
        </Link>
      </div>

      <div className="row">
        {resumeData?.length > 0 ? (
          resumeData.map((item) => (
            <div className="col-md-3">
              <Card style={{ width: "100%" }}>
                <Card.Body>
                  <Card.Title>{item?.name}</Card.Title>
                  <span onClick={()=>handleDeleteResume(item.id)} className="btn"><MdDelete /></span>
                  <Card.Subtitle className="mb-2 text-muted">
                    {item?.courseName}
                  </Card.Subtitle>

                  <Card.Title>Course</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    {item?.college} | {item?.university} | {item?.year}
                  </Card.Subtitle>
                </Card.Body>
              </Card>
            </div>
          ))
        ) : (
          <div className="text-center py-5">
            <p className="text-muted m-0">No resumes downloaded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
export default History;
