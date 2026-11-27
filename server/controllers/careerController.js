const CareerProfile = require("../models/CareerProfile");
const careerRoles = require("../data/careerRoles");

const analyzeCareer = async (req, res) => {
    try {
        const profile = await CareerProfile.findOne({
            userId: req.userId,
        });

        if (!profile) {
            return res.status(404).json({
                message: "Please create your career profile first.",
            });
        }

        const userSkills = profile.skills.map((skill) =>
            skill.toLowerCase().trim()
        );

        const careerMatches = careerRoles.map((career) => {
            const matchedSkills = career.skills.filter((requiredSkill) =>
                userSkills.includes(requiredSkill)
            );

            const matchPercentage = Math.round(
                (matchedSkills.length / career.skills.length) * 100
            );

            const missingSkills = career.skills.filter(
                (requiredSkill) =>
                    !userSkills.includes(requiredSkill)
            );

            return {
                role: career.role,
                matchPercentage,
                matchedSkills,
                missingSkills,
            };
        });

        careerMatches.sort(
            (a, b) => b.matchPercentage - a.matchPercentage
        );

        res.status(200).json({
            analysis: {
                preferredRole: profile.preferredRole,
                skills: profile.skills,
                interests: profile.interests,
                careerMatches,
            },
        });

    } catch (error) {
        console.error("Career analysis error:", error);

        res.status(500).json({
            message: "Failed to analyze career profile.",
        });
    }
};

module.exports = {
    analyzeCareer,
};