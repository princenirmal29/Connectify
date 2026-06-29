const express = require("express");
const bcrypt =require("bcryptjs");
const jwt =require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", async (req,res)=>{
    try{
        console.log(req.body);
        const{
          name,
          email,
          password,
           }=req.body;

        const hashedPassword =await bcrypt.hash(password,10);

        const user=await User.create({
            name,
            email,
            password:hashedPassword,
        });
        res.status(201).json({
            success:true,
            user,
        });
    }catch(error){
        console.error(error);

        res.status(500).json({
            success:false,
            message:error.message,
        });
    }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // Login successful
   // Generate JWT
 const token = jwt.sign(
  {
    id: user._id,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "7d",
  }
 );

 res.status(200).json({
  success: true,
  message: "Login Successful",
  token,
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
   },
  });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/profile", authMiddleware, async (req, res) => {
    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            user,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});


router.put("/profile", authMiddleware, async (req, res) => {
    try {

        const {
            name,
            headline,
            bio,
            location,
            company,
            college,
            skills,
        } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                headline,
                bio,
                location,
                company,
                college,
                skills,
            },
            {
                new: true,
                runValidators: true,
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});
module.exports = router;