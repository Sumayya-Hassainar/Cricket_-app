const User =require("../models/User")
const bcrypt=require("bcryptjs")
const generateToken= require ("../utils/generateToken")

exports.register=async(req ,res ,next)=>{
    try{
        const{name,email,password,role}=req.body
        const userExists =await User.findOne({email})
        if (userExists)return res.status(400).json({message:"User already exist"})

            const hashedPassword= await bcrypt.hash(password,10)

            const user =await User.create({
                name,
                email,
                password:hashedPassword,
                role
            })
            res.json({
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                token:generateToken (user._id, user.role)
            })
        
    }
    catch(error){
        next(error)
    
    }

}
exports.login =async(req, res, next)=>{
    try{
        const{email, password}=req.body

        const user=await User.findOne({email})
        if(!isMatch)return res.status(400).json({message:"Invalid credentials"})

            const isMatch=await bcrypt.compare(password, user.password)
            if(!isMatch)return res.status(400).json({message:"Invalid credentials"})

                res.json({
                    _id:user._id,
                    name: user.name,
                    email:user.role,
                    role:user.role,
                    token: generateToken(user._id,user.role)
                })
    }
    catch(error){
        next(error)
    }
}
exports.login=async(req,res,next)=>{
    try{
        const{email,password}=req.body

        const user= await User.findOne({email})
        if(!user)return res.status(400).json({message:"Invaild credentials"})

            const isMatch = await bcrypt.compare(password, user.password)
            if (!isMatch)return res.status(400).json({message:"Invalid credentials"})

                res.json ({
                    _id:user._id,
                    name:user.name,
                    email:user.email,
                    role:user.role,
                    token: generateToken(user._id, user.role)
                })
    }
    catch (error){
        next(error)
    }
}