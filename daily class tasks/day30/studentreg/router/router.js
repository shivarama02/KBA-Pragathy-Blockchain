import { Router } from "express";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


const router = Router()
const student = new Map()

router.post('/signup',async(req,res) => {
    try{
        const {StudentName,StudentId,Email,Password}=req.body
        console.log(StudentName)

        try{
            const newPass = await bcrypt.hash(Password,5)

            const result = student.get(StudentName)

            if(result){
                return res.status(200).json({msg:"Student already Exist!"})
            }
            else{
                student.set(StudentName,{StudentId,Email,newPass})

                return res.status(200).json({msg:"Student registration success!"})
            }
        }
        catch(err){
             return res.status(500).json({msg:"Something Went Wrong in password hashing!"})
        }
    }
    catch(err){
        console.log(err)
        return res.status(500).json({msg:"Something went wrong!"})
    }
})

router.post('/login',async(req,res) => {
    try {
        const {StudentName,Password}=req.body
        const result = student.get(StudentName)
        
        if(!result){
            return res.status(404).json({msg:"Student not Registered!"})
        }
        else{
            const valid = await bcrypt.compare(Password,result.newPass)
            if(valid){
                const token = jwt.sign({StudentName,StudentId:result.StudentId},process.env.SECRET_KEY,{expiresIn:'30min'})
                
                if(token){
                    res.cookie('authToken',token,{httpOnly:true})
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
