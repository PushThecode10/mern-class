import express from "express"
import { createUser, loginUser, logoutUser, sendUserOtp } from "../authController/userAuth.js";


const router = express.Router();


router.post("/register", createUser)
router.post("/login", loginUser)
router.post("/logout", logoutUser)
router.post("/send-otp", sendUserOtp)

export default router;



//get //read
//post //create
//put //update

//delete //delete