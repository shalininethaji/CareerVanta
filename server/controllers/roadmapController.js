const CareerProfile=require("../models/CareerProfile")
const careerRoadmaps=require("../data/careerRoadmaps")
const careerRoles=require("../data/careerRoles")

const getCareerRoadmap=async(req,res)=>{
    try{
        const profile=await CareerProfile.findOne({userId: req.userId})
        if (!profile){
            return res.status(404).json({
                message: "Please create your career profile first"
            })
        }

        const userSkills=(profile.skills||[]).map((skill)=>
        skill.toLowerCase().trim())

        let targetRole=profile.preferredRole||""
        let roadmapRole=Object.keys(careerRoadmaps).find((role)=>
        role.toLowerCase()===targetRole.toLowerCase())

        if (!roadmapRole){
            const careerMatches=careerRoles.map((career)=>{
                const matchedSkills=career.skills.filter((skill)=>
                    userSkills.includes(skill))

                const matchPercentage=Math.round(
                    (matchedSkills.length/career.skills.length)*100
                )

                return{
                    role: career.role,
                    matchPercentage
                }
            })

            .sort((a,b)=> b.matchPercentage- a.matchPercentage)

            roadmapRole=careerMatches[0]?.role
        }

        if (!roadmapRole||!careerRoadmaps[roadmapRole]){
            return res.status(404).json({
                message: "We could not generate a roadmap for your profile yet"
            })
        }

        const roadmap=careerRoadmaps[roadmapRole]

        let completedSkills=0
        let totalSkills=0

        const roadmapWithProgress=roadmap.map((step)=>{
            const stepSkills=step.skills||[]
            const realSkills=stepSkills.filter((skill)=>
            skill !=="project development" &&
            skill !=="portfolio" &&
            skill !=="interview preparation")

            const matchedSkills=realSkills.filter((skill)=>
            userSkills.includes(skill))

            totalSkills+=realSkills.length
            completedSkills+=matchedSkills.length

            const completed=realSkills.length> 0 &&
            matchedSkills.length===realSkills.length

            return{
                ...step,
                completed,
                matchedSkills,
                missingSkills: realSkills.filter((skill)=>
                !userSkills.includes(skill))
            }
        })

        const progressPercentage=totalSkills > 0
        ? Math.round((completedSkills/totalSkills)*100):0

        res.status(200).json({
            roadmap: {
                targetRole: roadmapRole,
                progressPercentage,
                completedSkills,
                totalSkills,
                steps: roadmapWithProgress
            }
        })
    }
    catch(error){
        console.error("Career roadmap error:",error)

        res.status(500).json({
            message: "Failed to generate career roadmap"
        })
    }
}

module.exports={getCareerRoadmap}