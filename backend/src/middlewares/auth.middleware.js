import foodPartnerModel from "../models/foodpartner.model.js";
import userModel from "../models/user.model.js";

import jwt from "jsonwebtoken"

async function authFoodPartnerMiddleware(req, res, next){
  const token =req.cookies.token;
  if(!token){
    return res.status(401).json({
        message:"please login first"
    })
  }
  try {

  const decoded =  jwt.verify(token, process.env.JWT_SECRET)
  const foodPartner = await foodPartnerModel.findById(decoded.id)
  req.foodPartner = foodPartner
  next();    
  } catch (error) {
     return res.status(401).json({
        message:"invalid token"
    })
  }


}

 async function authUserMiddleware(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.id);

        req.user = user

        next()

    } catch (err) {

        return res.status(401).json({
            message: "Invalid token"
        })

    }

}







export{authFoodPartnerMiddleware, authUserMiddleware}

/*async function authUserMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    req.user = user; // attach user info to request
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}*/



