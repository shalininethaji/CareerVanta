import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";
import "./CareerRoadmap.css";

function CareerRoadmap() {
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchRoadmap = async () => {
            try {
                const response = await API.get("/roadmap");
                setRoadmap(response.data.roadmap);
            } catch (error) {
                console.error(
                    "Roadmap loading error:",
                    error.response?.data || error.message
                );

                if (error.response?.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                setError(
                    error.response?.data?.message ||
                    "Unable to load your career roadmap."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRoadmap();
    }, [navigate]);

    if (loading) {
        return (
            <div className="roadmap-loading">
                Loading your career roadmap...
            </div>
        );
    }

    if (error) {
        return (
            <div className="roadmap-loading">
                <h2>Unable to Load Roadmap</h2>
                <p>{error}</p>
                <Link to="/profile" className="roadmap-primary-button">
                    Update Profile
                </Link>
            </div>
        );
    }

    if (!roadmap) {
        return null;
    }

    return (
        <div className="roadmap-page">
            <main className="roadmap-main">

                {/* Header */}
                <header className="roadmap-header">
                    <div>
                        <p className="roadmap-eyebrow">
                            YOUR CAREER JOURNEY
                        </p>
                        <h1>Career Roadmap</h1>
                        <p className="roadmap-subtitle">
                            Follow a step-by-step learning plan
                            designed around your target career.
                        </p>
                    </div>

                    <Link
                        to="/skill-gap"
                        className="roadmap-secondary-button"
                    >
                        View Skill Gap
                    </Link>
                </header>

                {/* Overview */}
                <section className="roadmap-overview">
                    <div className="roadmap-overview-info">
                        <span className="roadmap-label">
                            YOUR TARGET ROLE
                        </span>

                        <h2>{roadmap.targetRole}</h2>

                        <p>
                            Build the skills, complete practical projects,
                            and prepare for your next career opportunity.
                        </p>
                    </div>

                    <div className="roadmap-progress-card">
                        <div className="roadmap-progress-heading">
                            <span>Skill Progress</span>
                            <strong>
                                {roadmap.progressPercentage}%
                            </strong>
                        </div>

                        <div
                            className="roadmap-progress-track"
                            role="progressbar"
                            aria-valuenow={roadmap.progressPercentage}
                            aria-valuemin={0}
                            aria-valuemax={100}
                        >
                            <div
                                className="roadmap-progress-fill"
                                style={{
                                    width: `${roadmap.progressPercentage}%`
                                }}
                            />
                        </div>

                        <p>
                            {roadmap.completedSkills} of{" "}
                            {roadmap.totalSkills} required skills matched
                            in your profile
                        </p>
                    </div>
                </section>

                {/* Roadmap Steps */}
                <section className="roadmap-steps-section">
                    <div className="roadmap-section-heading">
                        <div>
                            <p className="roadmap-eyebrow">
                                YOUR LEARNING PLAN
                            </p>
                            <h2>Steps to Reach Your Goal</h2>
                        </div>

                        <span className="roadmap-step-count">
                            {roadmap.steps.length} Steps
                        </span>
                    </div>

                    <div className="roadmap-timeline">
                        {roadmap.steps.map((step, index) => (
                            <article
                                className={`roadmap-step ${
                                    step.completed
                                        ? "roadmap-step-completed"
                                        : ""
                                }`}
                                key={step.step}
                            >
                                <div className="roadmap-timeline-marker">
                                    <div className="roadmap-step-number">
                                        {step.completed ? "✓" : step.step}
                                    </div>

                                    {index !== roadmap.steps.length - 1 && (
                                        <div className="roadmap-timeline-line" />
                                    )}
                                </div>

                                <div className="roadmap-step-card">
                                    <div className="roadmap-step-header">
                                        <div>
                                            <span className="roadmap-step-label">
                                                STEP {step.step}
                                            </span>

                                            <h3>{step.title}</h3>
                                        </div>

                                        <span
                                            className={`roadmap-status ${
                                                step.completed
                                                    ? "roadmap-status-completed"
                                                    : "roadmap-status-pending"
                                            }`}
                                        >
                                            {step.completed
                                                ? "Skills Matched"
                                                : "In Progress"}
                                        </span>
                                    </div>

                                    <p className="roadmap-step-description">
                                        {step.description}
                                    </p>

                                    <div className="roadmap-duration">
                                        <span>◷</span>
                                        Estimated duration: {step.duration}
                                    </div>

                                    <div className="roadmap-skill-list">
                                        {step.skills.map((skill) => {
                                            const isMatched =
                                                step.matchedSkills?.includes(
                                                    skill
                                                );

                                            return (
                                                <span
                                                    key={skill}
                                                    className={
                                                        isMatched
                                                            ? "roadmap-skill roadmap-skill-matched"
                                                            : "roadmap-skill"
                                                    }
                                                >
                                                    {isMatched ? "✓ " : "○ "}
                                                    {skill}
                                                </span>
                                            );
                                        })}
                                    </div>

                                    {step.missingSkills?.length > 0 && (
                                        <div className="roadmap-missing">
                                            <strong>Skills to focus on:</strong>
                                            <p>
                                                {step.missingSkills.join(", ")}
                                            </p>
                                        </div>
                                    )}

                                    {step.completed && (
                                        <p className="roadmap-completion-note">
                                            You already have the required
                                            technical skills listed for this
                                            step. Consider practising them
                                            through a project.
                                        </p>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Bottom action */}
                <section className="roadmap-bottom-card">
                    <div>
                        <h2>Keep Building Your Future</h2>
                        <p>
                            Review your skill gaps and continue improving
                            your profile as you learn.
                        </p>
                    </div>

                    <Link
                        to="/skill-gap"
                        className="roadmap-primary-button"
                    >
                        Continue Learning →
                    </Link>
                </section>

            </main>
        </div>
    );
}

export default CareerRoadmap;