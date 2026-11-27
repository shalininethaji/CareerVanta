import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css"
import "./Dashboard.css";

function Dashboard() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const getUser = async () => {
            try {
                const response = await API.get("/auth/me");

                setUser(response.data.user);

            } catch (error) {
                console.error(
                    "Failed to get user:",
                    error.response?.data || error.message
                );

                localStorage.removeItem("token");
                navigate("/login");
            } finally {
                setLoading(false);
            }
        };

        getUser();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading your dashboard...
            </div>
        );
    }

    return (
        <div className="dashboard-page">

            
            {/* Main Content */}
            <main className="dashboard-main">

                {/* Top Header */}
                <header className="dashboard-header">

                    <div>
                        <p className="dashboard-eyebrow">
                            DASHBOARD
                        </p>

                        <h1>
                            Welcome back, {user?.name} 👋
                        </h1>

                        <p className="dashboard-subtitle">
                            Let's continue building your career path.
                        </p>
                    </div>

                    <Link
                        to="/profile"
                        className="profile-button"
                    >
                        Complete Profile
                    </Link>

                </header>


                {/* Overview Cards */}
                <section className="overview-grid">

                    <Link
                        to="/profile"
                        className="overview-card"
                    >
                        <div className="overview-icon">
                            ◉
                        </div>

                        <div>
                            <h3>My Profile</h3>

                            <p>
                                Manage your career information
                            </p>
                        </div>

                        <span className="card-arrow">
                            →
                        </span>
                    </Link>


                    <Link
                        to="/career-analysis"
                        className="overview-card"
                    >
                        <div className="overview-icon">
                            ◈
                        </div>

                        <div>
                            <h3>Career Analysis</h3>

                            <p>
                                Explore matching career roles
                            </p>
                        </div>

                        <span className="card-arrow">
                            →
                        </span>
                    </Link>


                    <Link
                        to="/skill-gap"
                        className="overview-card"
                    >
                        <div className="overview-icon">
                            ◇
                        </div>

                        <div>
                            <h3>Skill Gap</h3>

                            <p>
                                Discover skills to develop
                            </p>
                        </div>

                        <span className="card-arrow">
                            →
                        </span>
                    </Link>

                </section>


                {/* Career Journey */}
                <section className="journey-card">

                    <div className="journey-header">

                        <div>

                            <p className="dashboard-eyebrow">
                                YOUR JOURNEY
                            </p>

                            <h2>
                                Build Your Career Path
                            </h2>

                        </div>

                    </div>


                    <div className="journey-steps">

                        <div className="journey-step completed">

                            <div className="journey-number">
                                ✓
                            </div>

                            <div>
                                <h3>Create an account</h3>

                                <p>
                                    Your CareerLens account is ready.
                                </p>
                            </div>

                        </div>


                        <div className="journey-line"></div>


                        <Link
                            to="/profile"
                            className="journey-step"
                        >

                            <div className="journey-number">
                                2
                            </div>

                            <div>
                                <h3>Complete your profile</h3>

                                <p>
                                    Add your education, skills and interests.
                                </p>
                            </div>

                            <span className="journey-arrow">
                                →
                            </span>

                        </Link>


                        <div className="journey-line"></div>


                        <Link
                            to="/career-analysis"
                            className="journey-step"
                        >

                            <div className="journey-number">
                                3
                            </div>

                            <div>
                                <h3>Explore your career options</h3>

                                <p>
                                    See which career paths match your profile.
                                </p>
                            </div>

                            <span className="journey-arrow">
                                →
                            </span>

                        </Link>


                        <div className="journey-line"></div>


                        <Link
                            to="/skill-gap"
                            className="journey-step"
                        >

                            <div className="journey-number">
                                4
                            </div>

                            <div>
                                <h3>Identify your skill gaps</h3>

                                <p>
                                    Find the skills you can develop next.
                                </p>
                            </div>

                            <span className="journey-arrow">
                                →
                            </span>

                        </Link>

                    </div>

                </section>


                {/* Quick Start */}
                <section className="quick-start">

                    <div>
                        <span className="quick-icon">
                            ✦
                        </span>
                    </div>

                    <div className="quick-content">

                        <h2>
                            Start with your career profile
                        </h2>

                        <p>
                            Tell CareerLens about your education,
                            skills, interests and preferred role to
                            receive personalized career insights.
                        </p>

                    </div>

                    <Link
                        to="/profile"
                        className="quick-button"
                    >
                        Build My Profile →
                    </Link>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;