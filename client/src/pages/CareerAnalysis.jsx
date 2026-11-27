import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./CareerAnalysis.css";

function CareerAnalysis() {
const [analysis, setAnalysis] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


const navigate = useNavigate();

useEffect(() => {
    const getCareerAnalysis = async () => {
        try {
            const response = await API.get("/career");

            console.log("Career Analysis:", response.data);

            setAnalysis(response.data.analysis);
        } catch (error) {
            console.error(
                "Failed to get career analysis:",
                error.response?.data || error.message
            );

            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            setError(
                error.response?.data?.message ||
                "Failed to load career analysis."
            );
        } finally {
            setLoading(false);
        }
    };

    getCareerAnalysis();
}, [navigate]);

if (loading) {
    return (
        <div className="career-analysis-loading">
            Loading your career analysis...
        </div>
    );
}

if (error) {
    return (
        <div className="career-analysis-loading">
            <h2>Unable to load Career Analysis</h2>
            <p>{error}</p>

            <Link to="/profile" className="update-profile-button">
                Update Profile
            </Link>
        </div>
    );
}

const careerMatches = analysis?.careerMatches || [];
const userSkills = analysis?.skills || [];

/*
 * The backend sorts career matches from highest
 * match percentage to lowest.
 */
const bestMatch = careerMatches[0];

/*
 * Career readiness is based on the user's strongest
 * career match.
 */
const careerReadiness = bestMatch?.matchPercentage || 0;

/*
 * Calculate overall skill strength across all supported
 * career roles.
 *
 * We collect unique skills required by all roles and
 * compare them with the user's skills.
 */
const allRequiredSkills = [
    ...new Set(
        careerMatches.flatMap((career) => career.matchedSkills || [])
    )
];

const skillStrength = allRequiredSkills.length
    ? Math.round(
          (allRequiredSkills.length /
              Math.max(userSkills.length, allRequiredSkills.length)) *
              100
      )
    : 0;

/*
 * Create a list of strengths from the user's actual skills.
 *
 * Skills that appear in at least one career match are
 * considered useful strengths.
 */
const strengthSkills = userSkills
    .filter((skill) => {
        const normalizedUserSkill = skill
            .toString()
            .trim()
            .toLowerCase();

        return careerMatches.some((career) =>
            (career.matchedSkills || []).some(
                (matchedSkill) =>
                    matchedSkill.toLowerCase() === normalizedUserSkill
            )
        );
    })
    .slice(0, 4);

/*
 * Fallback if the user has skills but none of them
 * currently match the supported career roles.
 */
const displayedStrengths =
    strengthSkills.length > 0
        ? strengthSkills
        : userSkills.slice(0, 4);

const getStrengthLevel = (skill) => {
    const normalizedSkill = skill.toLowerCase().trim();

    const strongMatch = careerMatches.some(
        (career) =>
            career.matchPercentage >= 70 &&
            career.matchedSkills?.some(
                (matchedSkill) =>
                    matchedSkill.toLowerCase() === normalizedSkill
            )
    );

    return strongMatch ? "Strong" : "Good";
};

return (
    <div className="career-analysis-page">

        {/* Main Content */}
        <main className="career-analysis-main">

            {/* Header */}
            <header className="career-analysis-header">

                <div>

                    <p className="career-analysis-eyebrow">
                        CAREER ANALYSIS
                    </p>

                    <h1>
                        Discover Your Career Path
                    </h1>

                    <p className="career-analysis-subtitle">
                        Explore career roles that match your skills,
                        education and interests.
                    </p>

                </div>

                <Link
                    to="/profile"
                    className="update-profile-button"
                >
                    Update Profile
                </Link>

            </header>


            {/* Profile Summary */}
            <section className="analysis-profile-summary">

                <div>
                    <p className="card-label">
                        PREFERRED CAREER
                    </p>

                    <h2>
                        {analysis?.preferredRole ||
                            "Explore Your Career Options"}
                    </h2>
                </div>

                {analysis?.interests && (
                    <div>
                        <p className="card-label">
                            CAREER INTEREST
                        </p>

                        <p>
                            {analysis.interests.join(", ")}
                        </p>
                    </div>
                )}

            </section>


            {/* Readiness Overview */}
            <section className="analysis-overview">

                <div className="readiness-card">

                    <div className="readiness-info">

                        <p className="card-label">
                            CAREER READINESS
                        </p>

                        <h2>
                            {careerReadiness}%
                        </h2>

                        <p>
                            {bestMatch
                                ? `Your strongest match is ${bestMatch.role}.`
                                : "Complete your career profile to discover your strongest career matches."}
                        </p>

                    </div>


                    <div className="readiness-circle">

                        <div
                            className="readiness-inner"
                            style={{
                                "--readiness": `${careerReadiness}%`
                            }}
                        >
                            <strong>
                                {careerReadiness}
                            </strong>

                            <span>
                                /100
                            </span>
                        </div>

                    </div>

                </div>


                <div className="analysis-stat">

                    <div className="stat-icon">
                        ◈
                    </div>

                    <div>

                        <span>
                            Career Matches
                        </span>

                        <strong>
                            {careerMatches.length}
                        </strong>

                        <small>
                            roles identified
                        </small>

                    </div>

                </div>


                <div className="analysis-stat">

                    <div className="stat-icon">
                        ◆
                    </div>

                    <div>

                        <span>
                            Skill Strength
                        </span>

                        <strong>
                            {skillStrength}%
                        </strong>

                        <small>
                            across your profile
                        </small>

                    </div>

                </div>

            </section>


            {/* Recommended Careers */}
            <section className="careers-section">

                <div className="section-header">

                    <div>

                        <p className="career-analysis-eyebrow">
                            RECOMMENDATIONS
                        </p>

                        <h2>
                            Career Paths For You
                        </h2>

                        <p>
                            Based on the information in your profile.
                        </p>

                    </div>

                </div>


                {careerMatches.length > 0 ? (

                    <div className="career-grid">

                        {careerMatches.map((career, index) => (

                            <div
                                className="career-card"
                                key={index}
                            >

                                <div className="career-card-top">

                                    <div className="career-icon">

                                        {career.role
                                            .split(" ")
                                            .map(word => word[0])
                                            .join("")
                                            .slice(0, 2)
                                            .toUpperCase()}

                                    </div>

                                    <span className="match-badge">
                                        {career.matchPercentage}% Match
                                    </span>

                                </div>


                                <h3>
                                    {career.role}
                                </h3>


                                <p className="career-description">

                                    {career.matchPercentage >= 80
                                        ? "Excellent alignment with your current skills and profile."
                                        : career.matchPercentage >= 60
                                        ? "Good alignment with your current skills. A few additional skills can improve your readiness."
                                        : career.matchPercentage >= 40
                                        ? "A potential career path with some skills to develop."
                                        : "Consider developing additional skills to become job-ready for this role."}

                                </p>


                                <div className="career-skills">

                                    {(career.matchedSkills || [])
                                        .slice(0, 3)
                                        .map((skill, skillIndex) => (

                                            <span key={skillIndex}>
                                                {skill}
                                            </span>

                                        ))}

                                </div>


                                <div className="career-card-footer">

                                    <span>

                                        {career.matchPercentage >= 80
                                            ? "Strong Match"
                                            : career.matchPercentage >= 60
                                            ? "Good Match"
                                            : "Develop Skills"}

                                    </span>

                                    <Link
                                        to="/skill-gap"
                                        className="explore-career-button"
                                    >
                                        Explore →
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <div className="career-empty-state">

                        <h3>
                            No career matches available
                        </h3>

                        <p>
                            Add some technical skills to your profile
                            to receive career recommendations.
                        </p>

                        <Link
                            to="/profile"
                            className="update-profile-button"
                        >
                            Update Profile
                        </Link>

                    </div>

                )}

            </section>


            {/* Strengths */}
            <section className="strengths-section">

                <div className="strengths-card">

                    <div className="section-header">

                        <div>

                            <p className="career-analysis-eyebrow">
                                YOUR STRENGTHS
                            </p>

                            <h2>
                                What You Already Do Well
                            </h2>

                            <p>
                                Skills from your profile that are
                                useful for your recommended career paths.
                            </p>

                        </div>

                    </div>


                    {displayedStrengths.length > 0 ? (

                        <div className="strength-list">

                            {displayedStrengths.map(
                                (skill, index) => (

                                    <div
                                        className="strength-item"
                                        key={index}
                                    >

                                        <div className="strength-icon">
                                            ✓
                                        </div>

                                        <div>

                                            <strong>
                                                {skill}
                                            </strong>

                                            <p>
                                                This skill contributes
                                                to your potential fit
                                                for your recommended
                                                career roles.
                                            </p>

                                        </div>

                                        <span>
                                            {getStrengthLevel(skill)}
                                        </span>

                                    </div>

                                )
                            )}

                        </div>

                    ) : (

                        <div className="career-empty-state">

                            <h3>
                                No skills added yet
                            </h3>

                            <p>
                                Add your technical skills to your
                                Career Profile to see your strengths.
                            </p>

                        </div>

                    )}

                </div>


                {/* Skill Gap Preview */}
                <div className="next-step-card">

                    <div className="next-step-icon">
                        ◇
                    </div>

                    <p className="career-analysis-eyebrow">
                        NEXT STEP
                    </p>

                    <h2>
                        Find Your Skill Gaps
                    </h2>

                    <p>
                        Discover which skills you need to develop
                        to become job-ready for your target career.
                    </p>

                    <Link to="/skill-gap">
                        View Skill Gap →
                    </Link>

                </div>

            </section>

        </main>

    </div>
);

}

export default CareerAnalysis;
