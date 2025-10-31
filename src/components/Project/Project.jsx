import React from 'react';
import './Project.css';

import rbooksky from '../../assets/rbooksky.png';
import job_portal from '../../assets/job_potal.png';
import student from '../../assets/student.png';



const Project = () => {
  const projects = [
   {
  img: student,
  title: "MERN Stack | Student Performance Analysis",
  desc: "Teachers can add marks, attendance, and view analytics dashboards. Built with MERN stack and secure authentication.",
  live: "https://student-frontend-tan-theta.vercel.app/login",
  code: "https://github.com/Ishwarya2006-N/student_backend"
},
{
  img: job_portal,
  title: "MERN Stack | Job Portal Website",
  desc: "Job seekers can apply and upload resumes, while recruiters manage posts and applications. Includes Clerk auth and Sentry monitoring.",
  live: "https://job-portal-frontend-beta-seven.vercel.app/",
  code: "https://github.com/Ishwarya2006-N/job_portal"
},

    {
      img: rbooksky,
      title: "React.js | Book Manager",
      desc: "A React app for managing books using a mock API. Users can add, edit, and delete books with title, author, and description.",
      live: "https://rbooksky.vercel.app/",
      code: "https://github.com/Ishwarya2006-N/rbooksky"
    }
  ];

  return (
    <div className="projects">
      <div className="head">
        <h1>My <span>Projects</span></h1>
        <div className="underline"></div>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-img">
              <img src={project.img} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn live">🌐 Live Demo</a>
                <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn code">🛠️ GitHub</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
