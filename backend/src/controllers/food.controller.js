import foodModel from "../models/food.model.js";
import uploadFile from "../services/storage.services.js"
import likeModel from "../models/likes.model.js";
import saveModel from "../models/save.model.js";
import { v4 as uuidv4 } from "uuid";


async function createFood(req, res){
  
   const fileUpoadResult=await uploadFile(req.file.buffer, uuidv4()  )
   const foodItem = await foodModel.create({
      name:req.body.name,
      description:req.body.description,
      video:fileUpoadResult.url,
      foodPartner:req.foodPartner._id
   })
   res.status(201).json({
      message:"food item is created sucessfully",
      food:foodItem
   })
   
   res.send("food item created")
} 

async function getFoodItem(req, res){
   const foodItem = await foodModel.find({})
   res.status(200).json({
      message:"food item is fetch sucessfully",
      foodItem
   })
}
  

async function likeFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await likeModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })

}

async function saveFood(req, res) {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    })

    res.status(201).json({
        message: "Food saved successfully",
        save
    })

}

export{createFood, getFoodItem,likeFood, saveFood} 


/*import path from "path";
import foodModel from "../models/food.model.js";
import uploadFile from "../services/storage.services.js";
import { v4 as uuidv4 } from "uuid";

async function createFood(req, res) {
  try {
    console.log("🟢 foodPartner:", req.foodPartner);
    console.log("🟡 req.file:", req.file);
    console.log("🟠 req.body:", req.body);

    // agar file hi nahi ayi  
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // unique filename generate karo + extension lagao
    const fileName = uuidv4() + path.extname(req.file.originalname);

    // file upload to ImageKit
    const fileUploadResult = await uploadFile(req.file.buffer, fileName);
    console.log("✅ Upload success:", fileUploadResult);

    // database me save karo
    const food = await foodModel.create({
      name: req.body.name.replace(/"/g, ""),  // quotes hatao
      video: fileUploadResult.url,
      description: req.body.description.replace(/"/g, ""),
      foodPartner: req.foodPartner._id,
    });

    res.status(201).json({
      message: "Food item created successfully",
      food,
    });

  } catch (error) {
    console.error("❌ Upload or DB error:", error);
    res.status(500).json({ message: error.message });
  }
}

export { createFood };*/


