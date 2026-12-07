import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = Router()
const user = new Map()

router.post('/signup',async(req,res) => {
    try{
        const {FirstName,LastName,UserName,Password,UserRole}=req.body
        console.log(UserName)

        try{
            const newPassword = await bcrypt.hash(Password,10)
            console.log(newPassword)

            const result = user.get(UserName)

            if(result){
                return res.status(201).json({msg:"user already exixst!"})
            }
            else{
                user.set(UserName,{FirstName,LastName,newPassword,UserRole})

                return res.status(201).json({msg:"Successfully Registered!"})
            }
        }
        catch(err){
            return res.status(500).json({msg:"Something Went Wrong in password hashing!"})
        }
    }
    catch(err){
        return res.status(500).json({msg:"Something went wrong!"})
    }
})

router.post('/login',async(req,res) => {
    try{
        const {UserName,Password}=req.body
        const result = user.get(UserName)

        if(!result){
            return res.status(404).json({msg:"User not registered"})
        }
        else{
            const valid = await bcrypt.compare(Password,result.newPassword)
            console.log(valid)

            if(valid){
                const token = jwt.sign({UserName,UserRole:result.UserRole},process.env.SECRET_KEY,{expiresIn:'1h'})
                if(token){
                    res.cookie('authToken',token,{
                        httpOnly:true
                    })
                    return res.status(200).json({msg:"Successfully logged in"})
                }
                else{
                    return res.status(400).json({msg:"Somrthing went wrong in token generation!"})
                }
            }
            else{
                    return res.status(400).json({msg:"Incorrect Username or Password!"})
                }
        }
    }
    catch(err){
        return res.status(500).json({msg:"Something went wrong!"})
    }
})

export default router