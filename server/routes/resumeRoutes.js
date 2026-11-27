const express=require("express")
const multer=require("multer")

const protect=require("../middleware/authMiddleware")
const {analyzeResume}=require("../controllers/resumeController")

const router=express.Router()

const upload=multer({storage: multer.memoryStorage(), limits: {fileSize: 5*1024*1024}})

router.post("/analyze",protect,upload.single("resume"),analyzeResume)

module.exports=router