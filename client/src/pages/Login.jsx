import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

function Login() {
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
            const response = await API.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);

            navigate("/dashboard");

        } catch (error) {
            console.error(
                "Login error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Login failed. Please check your credentials."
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
                        AI-Powered Career Guidance
                    </span>

                    <h1>
                        Your career journey
                        <span> starts here.</span>
                    </h1>

                    <p>
                        Discover your career direction, understand
                        your skill gaps, and build a path toward
                        your goals.
                    </p>

                </div>

                <p className="auth-brand-footer">
                    Discover. Develop. Grow.
                </p>

            </div>


            {/* Right Side */}
            <div className="auth-form-section">

                <div className="auth-form-container">

                    <Link to="/" className="mobile-auth-logo">
                        CareerLens
                    </Link>

                    <div className="auth-heading">

                        <h2>Welcome Back</h2>

                        <p>
                            Sign in to continue your career journey.
                        </p>

                    </div>


                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}


                    <form onSubmit={handleSubmit}>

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
                                placeholder="Enter your password"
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
                                ? "Signing In..."
                                : "Sign In"}
                        </button>

                    </form>


                    <p className="auth-switch">

                        Don't have an account?

                        {" "}

                        <Link to="/register">
                            Create an account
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

export default Login;