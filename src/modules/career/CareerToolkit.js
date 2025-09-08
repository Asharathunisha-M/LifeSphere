import React, { useState } from "react";
import { Rocket, Pin, FileText } from "lucide-react";
import "./CareerToolkit.css";

function CareerToolkit() {
  const interviewQuestions = [
    { q: "Tell me about yourself.", a: "Keep it short and professional. Highlight education, skills, and recent projects." },
    { q: "Why should we hire you?", a: "Showcase your skills, dedication, and how you can add value to the company." },
    { q: "Where do you see yourself in 5 years?", a: "Explain career goals, growth, and alignment with the company’s vision." },
    { q: "What are your strengths?", a: "Mention skills relevant to the role, backed with examples." },
    { q: "What are your weaknesses?", a: "Be honest and show how you are improving." },
    { q: "Describe a challenging project you worked on.", a: "Explain the problem, your approach, and the outcome." },
    { q: "How do you handle tight deadlines?", a: "Share time management strategies and prioritization methods." },
    { q: "Why do you want to work with us?", a: "Show company knowledge and alignment with your goals." },
    { q: "Explain a technical concept to a non-technical person.", a: "Demonstrate clarity, patience, and communication skills." },
  ];

  const resumeTips = [
    "Keep your resume 1-2 pages long.",
    "Highlight relevant projects and internships.",
    "Use action verbs like 'Developed', 'Designed', 'Implemented'.",
    "Customize your resume for each job role.",
    "Quantify achievements (e.g., 'Increased efficiency by 20%').",
    "Ensure proper formatting and no spelling mistakes.",
    "Include skills, certifications, and extracurriculars if relevant.",
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="career-container">
      <h3 className="career-title">
        <Rocket size={22} className="icon-style" /> Career Toolkit
      </h3>

      <div className="qa-section">
        <h4>
          <Pin size={20} className="icon-style" /> Common Interview Q&A
        </h4>
        <ul className="qa-list">
          {interviewQuestions.map((item, index) => (
            <li key={index} onClick={() => toggleAnswer(index)}>
              <strong>Q: {item.q}</strong>
              {openIndex === index && <p>A: {item.a}</p>}
            </li>
          ))}
        </ul>
      </div>

      <div className="resume-section">
        <h4>
          <FileText size={20} className="icon-style" /> Resume Tips
        </h4>
        <ul className="resume-list">
          {resumeTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CareerToolkit;
