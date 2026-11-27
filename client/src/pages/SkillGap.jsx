import { useEffect, useState } from "react";
import API from "../services/api";
import "./SkillGap.css";

const learningResources = {
    sql: [
        {
            title: "SQL Tutorial",
            description:
                "Learn SQL basics, queries, filtering, grouping and more.",
            type: "Learn",
            url: "https://www.w3schools.com/sql/"
        },
        {
            title: "SQL Practice",
            description:
                "Practice SQL using examples and interactive exercises.",
            type: "Practice",
            url: "https://www.w3schools.com/sql/sql_exercises.php"
        }
    ],

    excel: [
        {
            title: "Excel Data Analysis",
            description:
                "Learn how to work with data and perform analysis in Excel.",
            type: "Learn",
            url: "https://support.microsoft.com/en-us/excel"
        },
        {
            title: "Excel Data Model Tutorial",
            description:
                "Practice importing data and creating data models in Excel.",
            type: "Practice",
            url: "https://support.microsoft.com/en-us/excel/tutorial-import-data-into-excel-and-create-a-data-model"
        }
    ],

    pandas: [
        {
            title: "Pandas Documentation",
            description:
                "Learn DataFrames, Series and data manipulation with Pandas.",
            type: "Learn",
            url: "https://pandas.pydata.org/docs/"
        },
        {
            title: "Pandas User Guide",
            description:
                "Explore practical techniques for working with datasets.",
            type: "Practice",
            url: "https://pandas.pydata.org/docs/user_guide/"
        }
    ],

    "power bi": [
        {
            title: "Power BI Learning",
            description:
                "Learn dashboards, reports, data modeling and visualization.",
            type: "Learn",
            url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/"
        },
        {
            title: "Power BI Training",
            description:
                "Explore Microsoft learning modules for Power BI.",
            type: "Practice",
            url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/"
        }
    ],

    "data analysis": [
        {
            title: "Get Started with Data Analytics",
            description:
                "Learn fundamental concepts of data aggregation, grouping and visualization.",
            type: "Learn",
            url: "https://learn.microsoft.com/en-us/training/paths/understand-data-concepts/"
        },
        {
            title: "Data Analytics Learning",
            description:
                "Explore beginner-friendly data analytics concepts and exercises.",
            type: "Practice",
            url: "https://learn.microsoft.com/en-us/training/browse/?roles=data-analyst"
        }
    ]
};

function SkillGap() {
    const [skillGap, setSkillGap] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedSkill, setSelectedSkill] = useState(null);

    useEffect(() => {
        const getSkillGap = async () => {
            try {
                const response = await API.get("/skill-gap");

                console.log("Skill Gap:", response.data);

                setSkillGap(response.data.skillGap);
            } catch (error) {
                console.error(
                    "Failed to get skill gap:",
                    error.response?.data || error.message
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load skill gap"
                );
            } finally {
                setLoading(false);
            }
        };

        getSkillGap();
    }, []);

    if (loading) {
        return (
            <main className="skill-gap-page">
                <div className="skill-gap-loading">
                    <div className="loading-spinner"></div>
                    <h2>Analyzing your skill gap...</h2>
                    <p>
                        Comparing your skills with the requirements of your
                        target career.
                    </p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="skill-gap-page">
                <div className="skill-gap-error">
                    <h2>Unable to load Skill Gap</h2>
                    <p>{error}</p>
                </div>
            </main>
        );
    }

    return (
        <main className="skill-gap-page">

            {/* Header */}
            <div className="skill-gap-header">
                <div>
                    <p className="page-label">CAREER DEVELOPMENT</p>

                    <h1>Skill Gap Analysis</h1>

                    <p className="page-description">
                        Understand the skills you already have and identify
                        what you need to learn for your target career.
                    </p>
                </div>
            </div>


            {/* Target Role */}
            <section className="target-role-card">

                <div className="target-role-icon">
                    ◈
                </div>

                <div>
                    <p className="skill-card-label">TARGET CAREER</p>

                    <h2>{skillGap?.role || "Career Role"}</h2>

                    <p>
                        Your skill analysis is based on the requirements
                        of this career role.
                    </p>
                </div>

            </section>


            {/* Summary Cards */}
            <section className="skill-summary">

                <div className="summary-card">
                    <div className="summary-icon required-icon">
                        ◫
                    </div>

                    <div>
                        <p>Total Required Skills</p>
                        <h2>
                            {skillGap?.totalRequiredSkills || 0}
                        </h2>
                    </div>
                </div>


                <div className="summary-card">
                    <div className="summary-icon matched-icon">
                        ✓
                    </div>

                    <div>
                        <p>Skills You Have</p>
                        <h2>
                            {skillGap?.skillsYouHave || 0}
                        </h2>
                    </div>
                </div>


                <div className="summary-card">
                    <div className="summary-icon learn-icon">
                        +
                    </div>

                    <div>
                        <p>Skills to Learn</p>
                        <h2>
                            {skillGap?.skillsToLearn || 0}
                        </h2>
                    </div>
                </div>

            </section>
            

            <section className="match-card">

    <div className="match-header">
        <div>
            <p className="skill-card-label">SKILL MATCH</p>
            <h2>Your Career Readiness</h2>
        </div>

        <strong>
            {skillGap?.totalRequiredSkills
                ? Math.round(
                    (skillGap.skillsYouHave /
                        skillGap.totalRequiredSkills) * 100
                  )
                : 0}%
        </strong>
    </div>

    <div className="progress-bar">
        <div
            className="progress-fill"
            style={{
                width: `${
                    skillGap?.totalRequiredSkills
                        ? (skillGap.skillsYouHave /
                            skillGap.totalRequiredSkills) * 100
                        : 0
                }%`
            }}
        ></div>
    </div>

    <p className="match-description">
        You currently match{" "}
        <strong>{skillGap?.skillsYouHave || 0}</strong> out of{" "}
        <strong>{skillGap?.totalRequiredSkills || 0}</strong>{" "}
        required skills for this role.
    </p>

</section>

            {/* Skills You Have */}
            <section className="skills-section">

                <div className="section-head">
                    <div>
                        <h2>Skills You Have</h2>
                        <p>
                            Skills from your profile that match your target
                            career.
                        </p>
                    </div>

                    <span className="skill-count">
                        {skillGap?.matchedSkills?.length || 0} Skills
                    </span>
                </div>


                {skillGap?.matchedSkills?.length > 0 ? (

                    <div className="skills-list">

                        {skillGap.matchedSkills.map(
                            (skill, index) => (

                                <div
                                    className="skill-item"
                                    key={index}
                                >
                                    <div className="skill-check">
                                        ✓
                                    </div>

                                    <span>{skill}</span>

                                </div>

                            )
                        )}

                    </div>

                ) : (

                    <div className="empty-skills">
                        <div>✓</div>

                        <h3>No skill gaps found</h3>

                        <p>
                            You currently have all the required skills
                            for this role.
                        </p>
                    </div>

                )}

            </section>


            {/* Coming Next */}
            <section className="learning-section">

    <div className="learning-header">
        <div>
            <p className="page-label">NEXT STEP</p>

            <h2>Skills to Develop</h2>

            <p>
                Focus on these skills to become job-ready for your target career.
            </p>
        </div>

        <span className="skill-count">
            {skillGap?.missingSkills?.length || 0} Skills
        </span>
    </div>

    {skillGap?.missingSkills?.length > 0 ? (

        <div className="missing-skills-list">

            {skillGap.missingSkills.map((skill, index) => (

                <div className="missing-skill-item" key={index}>

                    <div className="missing-skill-icon">
                        +
                    </div>

                    <div className="missing-skill-content">
                        <h3>{skill}</h3>

                        <p>
                            Recommended skill for your target role.
                        </p>
                    </div>

                    <button
    className="learn-badge"
    onClick={() => setSelectedSkill(skill)}
>
    Learn
</button>

                </div>

            ))}

        </div>

    ) : (

        <div className="empty-skills">
            <div>✓</div>

            <h3>No skill gaps found</h3>

            <p>
                You currently have all the required skills for this role.
            </p>
        </div>

    )}

</section>
{selectedSkill && (
    <section className="skill-details-card">

        <div className="skill-details-header">

            <div>
                <p className="page-label">
                    LEARNING PATH
                </p>

                <h2>
                    Learn {selectedSkill}
                </h2>
            </div>

            <button
                className="close-skill-button"
                onClick={() => setSelectedSkill(null)}
            >
                ×
            </button>

        </div>


        <div className="skill-details-content">

            <h3>
                Why learn {selectedSkill}?
            </h3>

            <p>
                {selectedSkill} is an important skill for
                your target role as a {skillGap?.role}.
                Developing this skill can help reduce your
                current career skill gap.
            </p>


            <h3>
                What to focus on
            </h3>

            <ul>
                <li>Understand the fundamentals</li>
                <li>Practice with real-world examples</li>
                <li>Build a small project</li>
                <li>Add the skill to your career profile</li>
            </ul>

            <h3>
    Recommended Resources
</h3>

<div className="learning-resources">

    {learningResources[
        selectedSkill?.toLowerCase()
    ]?.map((resource, index) => (

        <div
            className="resource-card"
            key={index}
        >

            <div className="resource-icon">
                {resource.type === "Practice" ? "◇" : "◈"}
            </div>

            <div className="resource-info">

                <h4>
                    {resource.title}
                </h4>

                <p>
                    {resource.description}
                </p>

            </div>

            <a
    href={resource.url}
    target="_blank"
    rel="noopener noreferrer"
    className="resource-button"
>
    {resource.type === "Practice"
        ? "Practice →"
        : "Start Learning →"}
</a>

        </div>

    ))}

</div>

        </div>

    </section>
)}

        </main>
    );
}

export default SkillGap;