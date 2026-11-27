const express=require("express")
const protect=require("../middleware/authMiddleware")

const{getCareerRoadmap}=require("../controllers/roadmapController")

const router=express.Router()

router.get("/",protect,getCareerRoadmap)

module.exports=router