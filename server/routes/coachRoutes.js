const express=require("express")
const protect=require("../middleware/authMiddleware")

const {getCareerChat, sendCoachMessage, clearCareerChat}=require("../controllers/coachController")

const router=express.Router()

router.get("/",protect,getCareerChat)
router.post("/message",protect,sendCoachMessage)
router.delete("/",protect,clearCareerChat)

module.exports=router