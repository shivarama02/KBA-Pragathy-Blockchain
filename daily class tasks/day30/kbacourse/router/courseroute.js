import { Router } from "express";
import { course } from "./adminroute.js";

const user = Router()

user.get('/getCourseByName', (req,res) => {
    try{
        const key = req.query.CourseName

        const result = course.get(key)

        if(result){
            return res.status(200).json({ result })
        }
        else{
            return res.status(404).json({msg:"Course not found!"})
        }
    }
    catch(err){
        return res.status(500).json({msg:"Internal server error!"})
    }
})

user.get('/getCourse/:name', (req,res) => {
    try{
        const key = req.params.name

        const result = course.get(key)

        if(result){
            return res.status(200).json({ result })
        }
        else{
            return res.status(404).json({msg:"Course not found!"})
        }
    }
    catch(err){
        return res.status(500).json({msg:"Internal server error!"})
    }
})

user.get('/getAllCourse', (req,res) => {
    try{
        return res.status(200).json(Object.fromEntries(course))
    }
    catch(err){
        return res.status(500).json({msg:"Internal server error!"})
    }
})

export default user