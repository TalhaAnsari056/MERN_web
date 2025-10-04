// import User from "./models/User.js";
import express from 'express';
import jwt from 'jsonwebtoken';
let route = express.Router();

route.post('/', async (req, res) => {
    const { email, password } = req.body;
    // validate
    const user = await User.findOne({ email });
    if (!user) {return res.status(400).json({message:"Invalid credentials !"});}
    // genrate token
    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
    // set cookie
    res.cookie("token",token,{
        httpOnly : true,
        secure : true ,  
        // set secure :false in case of http://localhost and sameSite --> "lax" or" strict" 
        sameSite : "none",
        maxAge : 3600000
    });
    res.json({message : "Login Successful !"});

})
export default route;