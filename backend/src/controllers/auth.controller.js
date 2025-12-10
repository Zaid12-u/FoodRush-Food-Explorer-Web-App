import userModel from "../models/user.model.js";
import foodPartnerModel from "../models/foodpartner.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
//registeruser
async function registerUser(req, res) {
  const { fullName, email, password } = req.body;

  const isUserAlreadyExist = await userModel.findOne({
    email,
  });

  if (isUserAlreadyExist) {
    return res.status(400).json({
      message: "user already exist",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user registered successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}
//loginuser
async function loginUser(req, res) {
    const {email,password}= req.body
    const user = await userModel.findOne({
        email
    })
    if(!user){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }

    const isPasswodValid = await bcrypt.compare(password, user.password)

    if(!isPasswodValid){
      return res.status(400).json({
        message:"invalid email or password"
      })
    }

     const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

 res.status(201).json({
    message: "user loggedin successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
}
//logoutuser
async function logoutUser(req,res) {
  res.clearCookie("token");
  res.status(200).json({
    message:"user logout successfully"
  })
}
//registerfoodpartner
async function registerFoodPartner(req, res) {
  const { name, email, password, phone, address, contactName } = req.body;

  const isAccountAlreadyExist = await foodPartnerModel.findOne({ email });

  if (isAccountAlreadyExist) {
    return res.status(400).json({
      message: "Food partner already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const foodpartner = await foodPartnerModel.create({
    name,
    email,
    password:hashedPassword,
    phone,
    address,
    contactName
  })
  const token = jwt.sign({
    id: foodpartner._id,
  },process.env.JWT_SECRET)
  res.cookie("token",token)    


   res.status(201).json({
    message: "user registered successfully",
    foodpartner: {
      _id: foodpartner._id,
      email: foodpartner.email,
      fullName: foodpartner.fullName,
      contactName: foodpartner.contactName,
      phone: foodpartner.phone,
      address: foodpartner.address
    },
  });

}
//loginfoodpartner
async function loginfoodPartner (req, res) {
    const {email,password}= req.body
    const foodpartner = await foodPartnerModel.findOne({
        email
    })
    if(!foodpartner){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }

    const isPasswodValid = await bcrypt.compare(password, foodpartner.password)

    if(!isPasswodValid){
      return res.status(400).json({
        message:"invalid email or password"
      })
    }

     const token = jwt.sign(
    {
      id: foodpartner._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

 res.status(200).json({
    message: "foodpartner loggedin successfully",
    user: {
      _id: foodpartner._id,
      email: foodpartner.email,
      fullName: foodpartner.fullName,
    },
  });
}
//logout foodpartner
async function logoutfoodPartner(req,res) {
  res.clearCookie("token");
  res.status(200).json({
    message:"foorpartner logout successfully"
  })
}







export { registerUser, loginUser, logoutUser, registerFoodPartner, loginfoodPartner, logoutfoodPartner };
