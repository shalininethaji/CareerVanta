
const pdf = require("pdf-parse");

const roleSkills = {
  "AI/ML Engineer": [
    "python",
    "machine learning",
    "tensorflow",
    "pytorch",
    "scikit-learn",
    "deep learning",
  ],
  "Data Scientist": [
    "python",
    "machine learning",
    "statistics",
    "pandas",
    "numpy",
    "data science",
  ],
  "Data Analyst": [
    "python",
    "sql",
    "excel",
    "pandas",
    "power bi",
    "data analysis",
  ],
  "Full Stack Developer": [
    "javascript",
    "react",
    "node.js",
    "express",
    "mongodb",
    "html",
    "css",
  ],
  "Frontend Developer": [
    "javascript",
    "react",
    "html",
    "css",
  ],
  "Backend Developer": [
    "node.js",
    "express",
    "mongodb",
    "sql",
    "javascript",
  ],
};

const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF resume.",
      });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        message: "Only PDF resumes are supported.",
      });
    }

    const parsedPdf = await pdf(req.file.buffer);
    const resumeText = parsedPdf.text.toLowerCase().replace(/\s+/g, " ").trim();

    if (!resumeText) {
      return res.status(400).json({
        message: "No readable text found. Please upload a text-based PDF.",
      });
    }

    const targetRole =
      req.body.targetRole || "Data Analyst";

    const requiredSkills = roleSkills[targetRole];

    if (!requiredSkills) {
      return res.status(400).json({
        message: "Please select a supported career role.",
      });
    }

    const matchedSkills = requiredSkills.filter((skill) =>
      resumeText.includes(skill.toLowerCase())
    );

    const missingSkills = requiredSkills.filter(
      (skill) => !matchedSkills.includes(skill)
    );

    const matchScore = Math.round(
      (matchedSkills.length / requiredSkills.length) * 100
    );

    const suggestions = [];

    if (missingSkills.length > 0) {
      suggestions.push(
        `Consider developing and demonstrating these skills: ${missingSkills.join(", ")}.`
      );
    }

    if (!resumeText.includes("project")) {
      suggestions.push(
        "Consider adding a Projects section with your contributions and results."
      );
    }

    if (
      !resumeText.includes("experience") &&
      !resumeText.includes("internship")
    ) {
      suggestions.push(
        "Highlight relevant internships, work experience, or practical projects."
      );
    }

    if (suggestions.length === 0) {
      suggestions.push(
        "Keep your resume updated and include measurable achievements."
      );
    }

    return res.status(200).json({
      message: "Resume analyzed successfully.",
      targetRole,
      matchScore,
      matchedSkills,
      missingSkills,
      totalRequiredSkills: requiredSkills.length,
      suggestions,
    });
  } catch (error) {
    console.error("Resume analysis error:", error);

    return res.status(500).json({
      message: "Unable to analyze this resume. Please try another PDF.",
    });
  }
};

module.exports = { analyzeResume };
