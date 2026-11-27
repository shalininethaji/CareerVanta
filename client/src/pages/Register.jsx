import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import '../App.css'

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await API.post("/auth/register", {
                name,
                email,
                password,
            });

            navigate("/login");

        } catch (error) {
            console.error(
                "Registration error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            {/* Left Side */}
            <div className="auth-brand">

                <Link to="/" className="auth-logo">
                    CareerLens
                </Link>

                <div className="auth-brand-content">

                    <span className="auth-badge">
                        Start Your Career Journey
                    </span>

                    <h1>
                        Discover where
                        <span> your career can go.</span>
                    </h1>

                    <p>
                        Create your CareerLens profile and get
                        personalized insights into your skills,
                        career opportunities, and next steps.
                    </p>

                </div>

                <p className="auth-brand-footer">
                    Discover. Develop. Grow.
                </p>

            </div>


            {/* Right Side */}
            <div className="auth-form-section">

                <div className="auth-form-container">

                    <Link
                        to="/"
                        className="mobile-auth-logo"
                    >
                        CareerLens
                    </Link>

                    <div className="auth-heading">

                        <h2>Create Your Account</h2>

                        <p>
                            Start building your career path today.
                        </p>

                    </div>


                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}


                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label htmlFor="name">
                                Full Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Account"}
                        </button>

                    </form>


                    <p className="auth-switch">

                        Already have an account?

                        {" "}

                        <Link to="/login">
                            Sign in
                        </Link>

                    </p>


                    <Link
                        to="/"
                        className="back-home"
                    >
                        ← Back to Home
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Register;