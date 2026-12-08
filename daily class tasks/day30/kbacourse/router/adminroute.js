import { Router } from "express";

const admin = Router()
const course = new Map()

admin.post('/addcourse', (req,res) => {
    try{
        const {CourseName,CourseId,CourseType,Description,Price}=req.body
        const result = course.get(CourseName)
        
        if(result){
            return res.send("Course already exist!")
        }
        
        else{
            course.set(CourseName,{CourseId,CourseType,Description,Price})
            return res.send("Course added Successfully")
        }
    }
    catch(err){
        return res.status(500).json({msg:"Something went wrong!"})
    }
})


export {admin,course}