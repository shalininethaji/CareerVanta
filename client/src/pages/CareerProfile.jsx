
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";
import "./CareerProfile.css";

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [formData, setFormData] = useState({
        education: "",
        fieldOfStudy: "",
        institution: "",
        graduationYear: "",
        skills: "",
        experience: "",
        preferredRole: "",
        interests: "",
        preferredLocation: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Get logged-in user and existing career profile
    useEffect(() => {
        const loadProfile = async () => {
            try {
                // Get logged-in user
                const userResponse = await API.get("/auth/me");

                setUser(userResponse.data.user);

                // Get career profile
                try {
                    const profileResponse = await API.get("/profile");

                    const profile = profileResponse.data.profile;

                    setFormData({
                        education: profile.education || "",
                        fieldOfStudy: profile.fieldOfStudy || "",
                        institution: profile.institution || "",
                        graduationYear: profile.graduationYear || "",
                        skills: Array.isArray(profile.skills)
                            ? profile.skills.join(", ")
                            : profile.skills || "",
                        experience: profile.experience || "",
                        preferredRole: profile.preferredRole || "",
                        interests: profile.interests || "",
                        preferredLocation: profile.preferredLocation || ""
                    });

                } catch (profileError) {
                    // 404 means profile has not been created yet
                    if (profileError.response?.status !== 404) {
                        console.error(
                            "Profile loading error:",
                            profileError
                        );
                    }
                }

            } catch (error) {
                console.error(
                    "Authentication error:",
                    error.response?.data || error.message
                );

                localStorage.removeItem("token");
                navigate("/login");

            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [navigate]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Save profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setMessage("");
        setError("");

        try {
            const response = await API.post("/profile", formData);

            setMessage(
                response.data.message ||
                "Career profile saved successfully!"
            );

        } catch (error) {
            console.error("Save profile error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to save career profile"
            );

        } finally {
            setSaving(false);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    // Loading
    if (loading) {
        return (
            <div className="profile-loading">
                Loading your profile...
            </div>
        );
    }

    return (
        <div className="profile-page">
            {/* Main Content */}
            <main className="profile-main">

                {/* Header */}
                <header className="profile-header">

                    <div>

                        <p className="profile-eyebrow">
                            MY PROFILE
                        </p>

                        <h1>
                            Build Your Career Profile
                        </h1>

                        <p className="profile-subtitle">
                            Tell CareerLens about yourself to receive
                            personalized career insights.
                        </p>

                    </div>

                </header>


                {/* Profile Form */}
                <section className="profile-card">

                    <form onSubmit={handleSubmit}>

                        {/* Personal Information */}
                        <div className="profile-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    ◉
                                </div>

                                <div>

                                    <h2>
                                        Personal Information
                                    </h2>

                                    <p>
                                        Basic information about you
                                    </p>

                                </div>

                            </div>


                            <div className="form-grid">

                                <div className="form-group">

                                    <label>
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        value={user?.name || ""}
                                        readOnly
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        value={user?.email || ""}
                                        readOnly
                                    />

                                </div>

                            </div>

                        </div>


                        {/* Education */}
                        <div className="profile-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    🎓
                                </div>

                                <div>

                                    <h2>
                                        Education
                                    </h2>

                                    <p>
                                        Add your academic background
                                    </p>

                                </div>

                            </div>


                            <div className="form-grid">

                                {/* Qualification */}
                                <div className="form-group">

                                    <label>
                                        Highest Qualification
                                    </label>

                                    <select
                                        name="education"
                                        value={formData.education}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select qualification
                                        </option>

                                        <option value="B.Tech / B.E">
                                            B.Tech / B.E
                                        </option>

                                        <option value="B.Sc">
                                            B.Sc
                                        </option>

                                        <option value="BCA">
                                            BCA
                                        </option>

                                        <option value="M.Tech / M.E">
                                            M.Tech / M.E
                                        </option>

                                        <option value="MCA">
                                            MCA
                                        </option>

                                        <option value="M.Sc">
                                            M.Sc
                                        </option>

                                        <option value="MBA">
                                            MBA
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>

                                    </select>

                                </div>


                                {/* Field of Study */}
                                <div className="form-group">

                                    <label>
                                        Field of Study
                                    </label>

                                    <input
                                        type="text"
                                        name="fieldOfStudy"
                                        value={formData.fieldOfStudy}
                                        onChange={handleChange}
                                        placeholder="e.g. Artificial Intelligence"
                                    />

                                </div>


                                {/* Institution */}
                                <div className="form-group">

                                    <label>
                                        Institution
                                    </label>

                                    <input
                                        type="text"
                                        name="institution"
                                        value={formData.institution}
                                        onChange={handleChange}
                                        placeholder="Your college or university"
                                    />

                                </div>


                                {/* Graduation Year */}
                                <div className="form-group">

                                    <label>
                                        Graduation Year
                                    </label>

                                    <select
                                        name="graduationYear"
                                        value={formData.graduationYear}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select year
                                        </option>

                                        <option value="2026">
                                            2026
                                        </option>

                                        <option value="2027">
                                            2027
                                        </option>

                                        <option value="2028">
                                            2028
                                        </option>

                                        <option value="2029">
                                            2029
                                        </option>

                                        <option value="2030">
                                            2030
                                        </option>

                                    </select>

                                </div>

                            </div>

                        </div>


                        {/* Skills */}
                        <div className="profile-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    ◆
                                </div>

                                <div>

                                    <h2>
                                        Skills
                                    </h2>

                                    <p>
                                        Tell us about your technical skills
                                    </p>

                                </div>

                            </div>


                            <div className="form-group">

                                <label>
                                    Technical Skills
                                </label>

                                <input
                                    type="text"
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    placeholder="e.g. Python, React, MongoDB, Machine Learning"
                                />

                                <span className="input-hint">
                                    Separate multiple skills with commas.
                                </span>

                            </div>

                        </div>


                        {/* Experience */}
                        <div className="profile-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    ◫
                                </div>

                                <div>

                                    <h2>
                                        Experience
                                    </h2>

                                    <p>
                                        Tell us about your experience level
                                    </p>

                                </div>

                            </div>


                            <div className="form-grid">

                                {/* Experience Level */}
                                <div className="form-group">

                                    <label>
                                        Experience Level
                                    </label>

                                    <select
                                        name="experience"
                                        value={formData.experience}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select experience
                                        </option>

                                        <option value="Student">
                                            Student
                                        </option>

                                        <option value="Fresher">
                                            Fresher
                                        </option>

                                        <option value="0–1 Years">
                                            0–1 Years
                                        </option>

                                        <option value="1–3 Years">
                                            1–3 Years
                                        </option>

                                        <option value="3–5 Years">
                                            3–5 Years
                                        </option>

                                        <option value="5+ Years">
                                            5+ Years
                                        </option>

                                    </select>

                                </div>


                                {/* Preferred Role */}
                                <div className="form-group">

                                    <label>
                                        Preferred Role
                                    </label>

                                    <input
                                        type="text"
                                        name="preferredRole"
                                        value={formData.preferredRole}
                                        onChange={handleChange}
                                        placeholder="e.g. ML Engineer"
                                    />

                                </div>

                            </div>

                        </div>


                        {/* Career Interests */}
                        <div className="profile-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    ✦
                                </div>

                                <div>

                                    <h2>
                                        Career Interests
                                    </h2>

                                    <p>
                                        Help us understand your career goals
                                    </p>

                                </div>

                            </div>


                            <div className="form-grid">

                                {/* Career Goal */}
                                <div className="form-group">

                                    <label>
                                        Career Goal
                                    </label>

                                    <textarea
                                        name="interests"
                                        value={formData.interests}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Tell us what kind of career you want to build..."
                                    ></textarea>

                                </div>


                                {/* Preferred Location */}
                                <div className="form-group">

                                    <label>
                                        Preferred Location
                                    </label>

                                    <input
                                        type="text"
                                        name="preferredLocation"
                                        value={formData.preferredLocation}
                                        onChange={handleChange}
                                        placeholder="e.g. Chennai, Bangalore, Remote"
                                    />

                                </div>

                            </div>

                        </div>


                        {/* Messages */}
                        {message && (
                            <div className="success-message">
                                ✓ {message}
                            </div>
                        )}

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}


                        {/* Save */}
                        <div className="profile-actions">

                            <button
                                type="submit"
                                className="save-profile-button"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : "Save Profile →"}
                            </button>

                        </div>

                    </form>

                </section>

            </main>

        </div>
    );
}

export default Profile;
