const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const profileRoutes=require("./routes/profileRoutes")
const careerRoutes=require("./routes/careerRoutes")
const skillGapRoutes=require("./routes/skillGapRoutes")
const roadmapRoutes=require("./routes/roadmapRoutes")
const resumeRoutes=require("./routes/resumeRoutes")
const connectDB = require("./config/db");

dotenv.config();

const coachRoutes=require("./routes/coachRoutes")

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "CareerLens API is running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile",profileRoutes)
app.use("/api/career",careerRoutes)
app.use("/api/skill-gap",skillGapRoutes)
app.use("/api/roadmap",roadmapRoutes)
app.use("/api/resume",resumeRoutes)
app.use("/api/coach",coachRoutes)


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});