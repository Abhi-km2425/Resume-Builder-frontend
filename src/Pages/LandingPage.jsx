import React from 'react'
import { Link } from 'react-router'

function LandingPage() {
  return (
   <>
   {/* hero section */}
      <div className="position-relative text-center text-white" style={{ height: "70vh", backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/002/779/403/large_2x/job-interview-conversation-hr-manager-and-job-candidate-meeting-for-interview-illustration-flat-vector.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="position-absolute top-50 start-50 translate-middle bg-light bg-opacity-50 p-4 rounded shadow" style={{ maxWidth: "600px" }}>
          <h1 className="text-dark">Designed to get hired.</h1>
          <p className="text-dark">Your skills, your story, your next job — all in one.</p>
          <Link to={"/form"}><button className="btn btn-dark">MAKE YOUR RESUME</button></Link>
        </div>
      </div>
  
      {/* tools section */}
      <div className="container py-5">
  <h2 className="text-center mb-5">Tools</h2>
  <div className="row align-items-center">
    {/* Left column */}
    <div className="col-md-6">
      <h5><strong>Resume</strong></h5>
      <p>Create unlimited new resumes and easily edit them afterwards.</p>

      <h5><strong>Cover Letters</strong></h5>
      <p>Easily write professional cover letters.</p>

      <h5><strong>Jobs</strong></h5>
      <p>Automatically receive new and relevant job postings.</p>

      <h5><strong>Applications</strong></h5>
      <p>Effortlessly manage and track your job applications in an organized manner.</p>
    </div>

    {/* Right column - Image */}
    <div className="col-md-6 text-center">
      <img
        src="https://th.bing.com/th/id/R.e71cfb9fd76c438d3cd8afa3b33ba089?rik=QCJP3ZtiRQa6YA&riu=http%3a%2f%2fclipground.com%2fimages%2fresume-clipart-2.jpg&ehk=VYKA7g8lWxUPF2n%2f1J%2fRqfRQAvUf2aQANTk%2bARi2ia4%3d&risl=&pid=ImgRaw&r=0" // place your image here
        alt="Resume Tools"
        className="img-fluid"
        style={{ maxHeight: "400px" }}
      />
    </div>
  </div>
</div>

{/* --- Testimony Section --- */}
      <div className="container py-5">
        <h2 className="text-center mb-5">Testimony</h2>
        <div className="row">
          {/* Left - Text */}
          <div className="col-md-6">
            <h5><strong>Trusted by professionals worldwide.</strong></h5>
            <p>
              At LiveCareer, we don't just help you create résumés — we help you land the job.
              Whether you're a seasoned professional or just starting out, our tools are designed to get results.
            </p>
            <p>
              In fact, users who used LiveCareer reported getting hired an average of 48 days faster.
            </p>
            <p>
              Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.
            </p>
          </div>

          {/* Right - Images grid */}
          <div className="col-md-6">
            <div className="row">
              <div className="col-4 mb-3">
                <img src="/images/user1.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user2.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user3.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user1.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user2.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user3.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user1.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user2.jpg" className="img-fluid rounded" alt="user" />
              </div>
              <div className="col-4 mb-3">
                <img src="/images/user3.jpg" className="img-fluid rounded" alt="user" />
              </div>
            </div>
          </div>
        </div>
      </div>
   </>
    
  )
}

export default LandingPage

