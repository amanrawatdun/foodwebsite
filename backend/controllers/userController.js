import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from "bcrypt";
import validator from "validator";


const createToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET);
}

//register user
const registerUser = async (req ,res)=>{
    const {name,password , email , role } = req.body;
    try{
        const exists = await userModel.findOne({email});
        if(exists) {
            return res.json({success:false,message:"user already exists"});
        }

        if(!validator.isEmail(email)){
            return res.json({success:false, message:"plzz enter valid email"});
        }

        if(password.length<8){
            return res.json({success:false, message:"password should be at least 8 characters long"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new userModel({name,password:hashedPassword, email , role});
        const user =await newUser.save();
        const token =createToken(user._id)
        res.json({success:true, message:"user registered successfully",role:newUser.role ,token});
    }catch(err){
        console.log(err);
        res.json({success:false, message:"error registering user"});
    }
}

//login user
const loginUser = async (req ,res)=>{
    const {email , password} =  req.body;
    try{
        const user = await userModel.findOne({email});
        if(!user){
            return res.json({success:false, message:"user not found"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.json({success:false, message:"Invalid credentials"});
        }
        const token = createToken(user._id);
        res.json({success:true, message:"user logged in successfully", token , role:user.role});

    }catch(err){
        console.log(err);
        res.json({success:false, message:"error logging in user"});
    }
}


export {loginUser , registerUser}
