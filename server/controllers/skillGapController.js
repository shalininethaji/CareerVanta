const CareerProfile=require("../models/CareerProfile")
const careerRoles=require("../data/careerRoles")

const getSkillGap=async(req,res)=>{
    try{
        const profile=await CareerProfile.findOne({
            userId: req.userId
        })

        if (!profile){
            return res.status(404).json({
                message: "Please create your career profile first"
            })
        }

        const selectedRole=profile.preferredRole.toLowerCase().trim()

        const career=careerRoles.find(
            (item)=>
                item.role.toLowerCase()===selectedRole
        )

        if (!career){
            return res.status(404).json({
                message: "Skill roadmap is not available for your preferred role yet"
            })
        }

        const userSkills=profile.skills.map((skill)=>
            skill.toLowerCase().trim()
        )

        const missingSkills=career.skills.filter(
            (requiredSkill)=>
                !userSkills.includes(requiredSkill)
        )

        const matchedSkills=career.skills.filter(
            (requiredSkill)=>
                userSkills.includes(requiredSkill)
        )

        res.status(200).json({
            skillGap: {
                role: career.role,
                matchedSkills,
                missingSkills,
                totalRequiredSkills: career.skills.length,
                skillsYouHave: matchedSkills.length,
                skillsToLearn: missingSkills.length
            }
        })
    }
    catch(error){
        console.error("Skill gap error:", error)

        res.status(500).json({
            message: "Failed to analyze skill gap"
        })
    }
}

module.exports={getSkillGap}