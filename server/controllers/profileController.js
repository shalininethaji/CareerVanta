
const CareerProfile = require("../models/CareerProfile");

// Convert frontend form data into the correct schema format
const processProfileData = (data) => ({
    education: data.education || "",
    fieldOfStudy: data.fieldOfStudy || "",
    institution: data.institution || "",
    graduationYear: data.graduationYear
        ? String(data.graduationYear)
        : "",

    // Frontend sends skills as comma-separated text
    skills: Array.isArray(data.skills)
        ? data.skills
        : (data.skills || "")
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),

    experience: data.experience || "",
    preferredRole: data.preferredRole || "",
    interests: data.interests || "",
    preferredLocation: data.preferredLocation || ""
});

// Create or update career profile
const createOrUpdateProfile = async (req, res) => {
    try {
        const profileData = processProfileData(req.body);

        let profile = await CareerProfile.findOne({
            userId: req.userId
        });

        if (profile) {
            Object.assign(profile, profileData);

            await profile.save();

            return res.status(200).json({
                message: "Career profile updated successfully",
                profile
            });
        }

        profile = await CareerProfile.create({
            userId: req.userId,
            ...profileData
        });

        return res.status(201).json({
            message: "Career profile created successfully",
            profile
        });
    } catch (error) {
        console.error("Profile error:", error);

        return res.status(500).json({
            message: "Failed to save career profile"
        });
    }
};

// Get career profile
const getProfile = async (req, res) => {
    try {
        const profile = await CareerProfile.findOne({
            userId: req.userId
        });

        if (!profile) {
            return res.status(404).json({
                message: "Career profile not found"
            });
        }

        return res.status(200).json({ profile });
    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            message: "Failed to get career profile"
        });
    }
};

module.exports = {
    createOrUpdateProfile,
    getProfile
};
