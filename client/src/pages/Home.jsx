
import { Link } from "react-router-dom";
import "./Home.css";

const features = [
    {
        icon: "◈",
        number: "01",
        title: "Career Analysis",
        description:
            "Discover career roles that align with your skills, education, and professional interests.",
        tag: "Find your direction",
    },
    {
        icon: "▤",
        number: "02",
        title: "Skill Gap Analysis",
        description:
            "Compare your current skills with your target role and identify what you need to learn.",
        tag: "Know what to learn",
    },
    {
        icon: "⌁",
        number: "03",
        title: "Career Roadmap",
        description:
            "Organize your career goals into a structured learning journey with clear milestones.",
        tag: "Plan your progress",
    },
    {
        icon: "▧",
        number: "04",
        title: "Resume Analyzer",
        description:
            "Review your resume against a target role and identify matching and missing skills.",
        tag: "Strengthen your resume",
    },
    {
        icon: "✳",
        number: "05",
        title: "AI Career Coach",
        description:
            "Get personalized guidance on learning plans, projects, interviews, and career decisions.",
        tag: "Get personalized guidance",
    },
    {
        icon: "↗",
        number: "06",
        title: "Personal Career Profile",
        description:
            "Bring your education, skills, experience, and career preferences together in one place.",
        tag: "Start with your profile",
    },
];

const steps = [
    {
        number: "01",
        title: "Build your profile",
        description:
            "Share your education, skills, experience, interests, and preferred career.",
    },
    {
        number: "02",
        title: "Explore your potential",
        description:
            "Understand suitable roles, compare your skills, and discover areas for improvement.",
    },
    {
        number: "03",
        title: "Take your next step",
        description:
            "Use your insights to plan learning, strengthen your resume, and prepare for opportunities.",
    },
];

function Home() {
    return (
        <div className="home-page">
            {/* Navbar */}
            <nav className="navbar">
                <Link to="/" className="navbar-logo">
                    <span className="brand-mark">C</span>
                    <span>Career<span className="brand-accent">Vanta</span></span>
                </Link>

                <div className="navbar-links">
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How It Works</a>
                    <a href="#about">About</a>
                    <Link to="/login" className="nav-login">
                        Log in
                    </Link>
                    <Link to="/register" className="nav-button">
                        Get Started <span>↗</span>
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="hero">
                <div className="hero-inner">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <span className="badge-dot"></span>
                            YOUR CAREER, WITH MORE CLARITY
                        </div>

                        <h1>
                            Your potential.
                            <br />
                            Your path.
                            <br />
                            <span>Your next chapter.</span>
                        </h1>

                        <p className="hero-description">
                            Turn your skills and ambitions into a clearer
                            career direction. Discover relevant roles,
                            identify skill gaps, and plan your next move
                            with AI-powered career guidance.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/register" className="primary-button">
                                Start Your Journey <span>→</span>
                            </Link>
                            <a href="#features" className="secondary-button">
                                Explore Features <span>↓</span>
                            </a>
                        </div>

                        <div className="hero-note">
                            <span className="note-check">✓</span>
                            Built for students and early-career professionals
                        </div>
                    </div>

                    {/* Career dashboard preview */}
                    <div className="hero-visual">
                        <div className="visual-glow"></div>

                        <div className="preview-card">
                            <div className="preview-header">
                                <div>
                                    <span className="preview-eyebrow">
                                        YOUR CAREER SPACE
                                    </span>
                                    <h3>Career overview</h3>
                                </div>
                                <span className="preview-menu">•••</span>
                            </div>

                            <div className="preview-welcome">
                                <div>
                                    <span>YOUR NEXT STEP STARTS HERE</span>
                                    <h3>Discover what you can become.</h3>
                                </div>
                                <div className="preview-sparkle">✳</div>
                            </div>

                            <div className="preview-section-title">
                                Explore your career tools
                            </div>

                            <div className="preview-tool">
                                <div className="preview-tool-icon icon-purple">
                                    ◈
                                </div>
                                <div className="preview-tool-info">
                                    <strong>Career Analysis</strong>
                                    <span>Explore matching career roles</span>
                                </div>
                                <span className="preview-arrow">↗</span>
                            </div>

                            <div className="preview-tool">
                                <div className="preview-tool-icon icon-blue">
                                    ▤
                                </div>
                                <div className="preview-tool-info">
                                    <strong>Skill Gap Analysis</strong>
                                    <span>Discover skills to develop</span>
                                </div>
                                <span className="preview-arrow">↗</span>
                            </div>

                            <div className="preview-tool">
                                <div className="preview-tool-icon icon-orange">
                                    ✳
                                </div>
                                <div className="preview-tool-info">
                                    <strong>AI Career Coach</strong>
                                    <span>Get guidance for your next move</span>
                                </div>
                                <span className="preview-arrow">↗</span>
                            </div>

                            <div className="preview-bottom">
                                <span className="preview-bottom-icon">✦</span>
                                <span>
                                    Small steps today. Stronger possibilities
                                    tomorrow.
                                </span>
                            </div>
                        </div>

                        <div className="floating-note floating-note-top">
                            <span className="floating-note-icon">✦</span>
                            <div>
                                <strong>Find your direction</strong>
                                <span>One step at a time</span>
                            </div>
                        </div>

                        <div className="floating-note floating-note-bottom">
                            <span className="floating-note-icon green">✓</span>
                            <div>
                                <strong>Keep growing</strong>
                                <span>Learn. Apply. Improve.</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-bottom-label">
                    <span>DISCOVER</span>
                    <span className="hero-label-line"></span>
                    <span>DEVELOP</span>
                    <span className="hero-label-line"></span>
                    <span>GROW</span>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="section features-section">
                <div className="home-section-heading">
                    <span className="section-label">WHAT YOU CAN DO</span>
                    <h2>
                        Everything you need to
                        <br />
                        <span>move forward.</span>
                    </h2>
                    <p>
                        From understanding your strengths to preparing for
                        opportunities, CareerLens brings your career journey
                        into one place.
                    </p>
                </div>

                <div className="feature-grid">
                    {features.map((feature) => (
                        <article className="feature-card" key={feature.number}>
                            <div className="feature-card-top">
                                <div className="feature-icon">
                                    {feature.icon}
                                </div>
                                <span className="feature-number">
                                    {feature.number}
                                </span>
                            </div>

                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>

                            <div className="feature-card-bottom">
                                <span>{feature.tag}</span>
                                <span className="feature-arrow">↗</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="section how-section">
                <div className="how-inner">
                    <div className="how-intro">
                        <span className="section-label">A SIMPLE PROCESS</span>
                        <h2>
                            Less guessing.
                            <br />
                            <span>More direction.</span>
                        </h2>
                        <p>
                            You don't need to have your entire future figured
                            out. Start with where you are, understand your
                            options, and decide what to do next.
                        </p>
                        <Link to="/register" className="text-link">
                            Find your starting point <span>→</span>
                        </Link>
                    </div>

                    <div className="steps-list">
                        {steps.map((step) => (
                            <article className="step-card" key={step.number}>
                                <div className="step-number">
                                    {step.number}
                                </div>
                                <div className="step-content">
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                                <span className="step-arrow">↗</span>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* About */}
            <section id="about" className="section about-section">
                <div className="about-panel">
                    <div className="about-decoration">
                        <span className="about-big-mark">C.</span>
                        <span className="about-orbit orbit-one"></span>
                        <span className="about-orbit orbit-two"></span>
                    </div>

                    <div className="about-content">
                        <span className="section-label">ABOUT CAREERLENS</span>
                        <h2>
                            Your career journey is
                            <br />
                            <span>uniquely yours.</span>
                        </h2>
                        <p>
                            CareerLens is an AI-powered career development
                            platform designed to help students and early-career
                            professionals explore opportunities, understand
                            their skill gaps, and make more informed decisions
                            about their future.
                        </p>
                        <p>
                            Instead of navigating your next step alone, use
                            personalized insights and practical tools to turn
                            uncertainty into an actionable plan.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="cta-orb cta-orb-one"></div>
                <div className="cta-orb cta-orb-two"></div>

                <div className="cta-content">
                    <span className="cta-label">YOUR NEXT CHAPTER STARTS HERE</span>
                    <h2>
                        Your ambition deserves
                        <br />
                        <span>a plan.</span>
                    </h2>
                    <p>
                        Take the first step toward a career that matches your
                        skills, interests, and goals.
                    </p>
                    <Link to="/register" className="cta-button">
                        Create Your Free Account <span>→</span>
                    </Link>
                    <div className="cta-login">
                        Already have an account?{" "}
                        <Link to="/login">Log in</Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="navbar-logo">
                            <span className="brand-mark">C</span>
                            <span>
                                Career<span className="brand-accent">Lens</span>
                            </span>
                        </Link>
                        <p>
                            Discover your direction.
                            <br />
                            Develop your potential.
                        </p>
                    </div>

                    <div className="footer-links">
                        <span>EXPLORE</span>
                        <a href="#features">Features</a>
                        <a href="#how-it-works">How It Works</a>
                        <a href="#about">About Us</a>
                    </div>

                    <div className="footer-links">
                        <span>GET STARTED</span>
                        <Link to="/register">Create Account</Link>
                        <Link to="/login">Log In</Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 CareerLens. All rights reserved.</p>
                    <p>Discover. Develop. Grow. <span>✦</span></p>
                </div>
            </footer>
        </div>
    );
}

export default Home;
