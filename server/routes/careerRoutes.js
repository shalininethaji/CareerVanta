const express = require("express")

const protect=require("../middleware/authMiddleware")

const {analyzeCareer}=require("../controllers/careerController")

const router = express.Router()

router.get("/", protect, analyzeCareer)

module.exports=router