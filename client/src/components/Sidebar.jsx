import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../App.css";

function Sidebar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        console.log("TOKEN:", token);

        if (!token) {
          console.log("No token found");
          return;
        }

        const response = await API.get("/auth/me");

        console.log("AUTH ME RESPONSE:", response.data);
        console.log("USER:", response.data.user);

        setUser(response.data.user);
      } catch (error) {
        console.error("AUTH ME ERROR:", error.response?.data || error);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

  return (
    <aside className="sidebar">

                <div>

                    {/* Logo */}
                    <div className="sidebar-logo">
                        <NavLink to="/">
                            CareerLens
                        </NavLink>
                    </div>


                    {/* Main Navigation */}
                    <div className="sidebar-section">

                        <p className="sidebar-label">
                            MAIN
                        </p>

                        <NavLink
                            to="/dashboard"
                            className="sidebar-link"
                        >
                            <span>▦</span>
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/profile"
                            className="sidebar-link"
                        >
                            <span>◉</span>
                            My Profile
                        </NavLink>

                    </div>


                    {/* Career */}
                    <div className="sidebar-section">

                        <p className="sidebar-label">
                            CAREER
                        </p>

                        <NavLink
                            to="/career-analysis"
                            className="sidebar-link"
                        >
                            <span>◈</span>
                            Career Analysis
                        </NavLink>

                        <NavLink
                            to="/skill-gap"
                            className="sidebar-link"
                        >
                            <span>◇</span>
                            Skill Gap
                        </NavLink>

                        <NavLink
                            to="/career-roadmap"
                            className="sidebar-link"
                        >
                            <span>➤</span>
                            Career Roadmap
                        </NavLink>

                    </div>


                    {/* Tools */}
                    <div className="sidebar-section">

                        <p className="sidebar-label">
                            TOOLS
                        </p>

                        <NavLink
                            to="/resume-analyzer"
                            className="sidebar-link"
                        >
                            <span>▤</span>
                            Resume Analyzer
                        </NavLink>

                        <NavLink
                            to="/coach"
                            className="sidebar-link"
                        >
                            <span>✦</span>
                            AI Career Coach
                        </NavLink>


                    </div>

                </div>


                {/* Sidebar Bottom */}
                <div className="sidebar-bottom">

                    <div className="sidebar-user">

                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>
                                {user?.name}
                            </strong>

                            <span>
                                {user?.email}
                            </span>
                        </div>

                    </div>

                    <button
                        onClick={handleLogout}
                        className="logout-button"
                    >
                        ↪ Logout
                    </button>

                </div>

            </aside>
  );
}

export default Sidebar;