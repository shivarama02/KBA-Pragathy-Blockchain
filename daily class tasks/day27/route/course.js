import { Router } from "express";

const course = Router()

course.post("/", (req,res) => {
    try{
        const {CourseName,Duration,CourseFee}=req.body

        console.log("Course name: ",CourseName)
        console.log("Duration : ",Duration)
        console.log("Course Fee: ",CourseFee)

        return res.send("Successfully Added!")
    }
    catch(err){
        console.log(err)
        return res.send("Something went wrong!")
    }
})

export default course