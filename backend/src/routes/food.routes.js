/*import express from "express"
import { createFood } from "../controllers/food.controller.js"
import { authFoodPartnerMiddleware } from "../middlewares/auth.middleware.js"
import multer from "multer"

 
const router = express.Router()

const upload = multer({
    storage:multer.memoryStorage(),
})

//pre fix /api/food/ but ye protected hona chaoye tu hm iska alag sy ek middleware create krygy
//router.post("/")

router.post("/", (req, res, next) => {
  console.log("🟢 /api/food route reached");
  next();
}, authFoodPartnerMiddleware, upload.single("videos"), createFood);










export default router*/
import express from "express";
import { createFood, getFoodItem, likeFood, saveFood } from "../controllers/food.controller.js";
import { authFoodPartnerMiddleware, authUserMiddleware } from "../middlewares/auth.middleware.js";
import multer from "multer";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/", (req, res, next) => {
  console.log("/api/food route reached");
  next();
}, authFoodPartnerMiddleware, upload.single("video"), createFood);

router.get("/",authUserMiddleware, getFoodItem)
router.post("/like",authUserMiddleware,likeFood)
router.post("/save",authUserMiddleware,saveFood)

export default router;
