import express from 'express'
import {registerUser,loginUser, logoutUser, registerFoodPartner, loginfoodPartner, logoutfoodPartner} from "../controllers/auth.controller.js";

const router = express.Router();
//user APIs
router.post('/user/register',registerUser)
router.post('/user/login',loginUser)
router.get("/user/logout", logoutUser)

//foodpartner APIs
router.post("/foodPartner/register", registerFoodPartner)
router.post("/foodPartner/login", loginfoodPartner)
router.get("/foodPartner/logout", logoutfoodPartner)


export default router;  