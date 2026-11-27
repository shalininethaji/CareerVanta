const express=require("express")

const protect=require("../middleware/authMiddleware")

const {createOrUpdateProfile,getProfile}=require("../controllers/profileController")

const router=express.Router()

router.post("/",protect,createOrUpdateProfile)

router.get("/",protect,getProfile)

module.exports=router