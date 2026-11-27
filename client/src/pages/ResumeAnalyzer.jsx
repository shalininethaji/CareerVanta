import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api"
import "./ResumeAnalyzer.css"

function ResumeAnalyzer(){

    const navigate=useNavigate()
    const [file,setFile]=useState()
    const [targetRole,setTargetRole]=useState("Data Analyst")
    const [result,setResult]=useState(null)
    const [loading,setLoading]=useState(false)
    const [error,setError]=useState("")

    const roles=["AI/ML Engineer", "Data Scientist", "Data Analyst", 
        "Full Stack Developer", "Frontend Developer", "Backend Developer"]

    const handleFileChange=(event)=>{
        const selectedFile=event.target.files?.[0]

        setError("")
        setResult(null)

        if (!selectedFile){
            setFile(null)
            return
        }

        if (selectedFile.type !== "application/pdf" &&
            !selectedFile.name.toLowerCase().endsWith(".pdf")
        ){
            setFile(null)
            setError("Please select a PDF file")
            event.target.value=""
            return
        }

        if (selectedFile.size >5*1024*1024){
            setFile(null)
            setError("File Size must not exceed 5MB")
            event.target.value=""
            return
        }

        setFile(selectedFile)
    }

    const handleAnalyze=async(event)=>{
        event.preventDefault()

        if (!file){
            setError("Please upload your resume first.")
            return
        }

        setLoading(true)
        setError("")
        setResult(null)

        try{
            const formData=new FormData()

            formData.append("resume",file)
            formData.append("targetRole", targetRole)

            const response=await API.post("/resume/analyze", formData)

            setResult(response.data)
        }
        catch(error){
            console.error("Resume analysis failed", error)

            if (error.response?.status===401){
                localStorage.removeItem("token")
                navigate("/login")
                return
            }

            setError(error.response?.data?.message || 
                "Unable to analyze your resume.. Please try again")
        }

        finally{
            setLoading(false)
        }
    }

    return(
        <div className="resume-analyzer-page">
      <main className="resume-analyzer-main">
        <header className="resume-analyzer-header">
          <div>
            <p className="resume-eyebrow">CAREER TOOLS</p>
            <h1>Resume Analyzer</h1>
            <p>
              Discover how well your resume matches your target career
              and find opportunities to improve it.
            </p>
          </div>
        </header>

        <section className="resume-upload-card">
          <div className="resume-section-heading">
            <div>
              <h2>Upload Your Resume</h2>
              <p>Upload a PDF to analyze your career-related skills.</p>
            </div>
            <span className="resume-heading-symbol">◇</span>
          </div>

          <form onSubmit={handleAnalyze}>
            <label className="resume-field-label" htmlFor="targetRole">
              Target Career
            </label>

            <select
              id="targetRole"
              className="resume-role-select"
              value={targetRole}
              onChange={(event) => {
                setTargetRole(event.target.value);
                setResult(null);
              }}
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <label className="resume-dropzone" htmlFor="resumeFile">
              <div className="resume-upload-icon">↑</div>

              <h3>
                {file ? file.name : "Choose your resume"}
              </h3>

              <p>
                {file
                  ? `${(file.size / 1024).toFixed(1)} KB · PDF`
                  : "Click here to browse your files"}
              </p>

              <span>PDF format · Maximum 5 MB</span>

              <input
                id="resumeFile"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                hidden
              />
            </label>

            {error && (
              <div className="resume-error-message" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="resume-analyze-button"
              disabled={loading}
            >
              {loading ? "Analyzing Resume..." : "Analyze Resume"}
            </button>
          </form>
        </section>

        {result && (
          <section className="resume-results">
            <div className="resume-results-heading">
              <div>
                <p className="resume-eyebrow">ANALYSIS REPORT</p>
                <h2>Your Resume Results</h2>
                <p>
                  Target role: <strong>{result.targetRole}</strong>
                </p>
              </div>
              <span className="resume-success-symbol">✓</span>
            </div>

            <div className="resume-score-card">
              <div
                className="resume-score-circle"
                style={{
                  "--score": `${result.matchScore}%`,
                }}
                role="img"
                aria-label={`Skill match score: ${result.matchScore}%`}
              >
                <div className="resume-score-inner">
                  <strong>{result.matchScore}%</strong>
                  <span>Skill Match</span>
                </div>
              </div>

              <div className="resume-score-description">
                <h3>Career Skill Match</h3>
                <p>
                  Your resume matches {result.matchedSkills.length} out
                  of {result.totalRequiredSkills} skills listed for this
                  role.
                </p>
                <p>
                  Use the missing skills below as a guide for your
                  learning plan.
                </p>
              </div>
            </div>

            <div className="resume-skill-grid">
              <div className="resume-skill-card">
                <div className="resume-skill-heading">
                  <h3>Matched Skills</h3>
                  <span className="resume-count resume-count-green">
                    {result.matchedSkills.length}
                  </span>
                </div>

                {result.matchedSkills.length > 0 ? (
                  <div className="resume-skill-list">
                    {result.matchedSkills.map((skill) => (
                      <span className="resume-skill-tag matched" key={skill}>
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="resume-empty-text">
                    No matching skills detected.
                  </p>
                )}
              </div>

              <div className="resume-skill-card">
                <div className="resume-skill-heading">
                  <h3>Skills to Develop</h3>
                  <span className="resume-count resume-count-orange">
                    {result.missingSkills.length}
                  </span>
                </div>

                {result.missingSkills.length > 0 ? (
                  <div className="resume-skill-list">
                    {result.missingSkills.map((skill) => (
                      <span className="resume-skill-tag missing" key={skill}>
                        + {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="resume-empty-text">
                    All listed role skills were detected.
                  </p>
                )}
              </div>
            </div>

            <div className="resume-suggestions-card">
              <h3>Suggestions to Improve</h3>

              {result.suggestions.map((suggestion, index) => (
                <div className="resume-suggestion-item" key={index}>
                  <span>{index + 1}</span>
                  <p>{suggestion}</p>
                </div>
              ))}
            </div>

            <div className="resume-result-actions">
              <button
                type="button"
                className="resume-secondary-button"
                onClick={() => {
                  setResult(null);
                  setFile(null);
                  setError("");
                }}
              >
                Analyze Another Resume
              </button>

              <button
                type="button"
                className="resume-primary-button"
                onClick={() => navigate("/skill-gap")}
              >
                Explore Skill Gap →
              </button>
            </div>

            <p className="resume-disclaimer">
              This score reflects keyword-based skill matching only.
              It is not a validated ATS score or a hiring prediction.
            </p>
          </section>
        )}
      </main>
    </div>
    )
}

export default ResumeAnalyzer