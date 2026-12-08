import { Router } from "express";

const feedback = Router()

feedback.get('/', (req,res) => {
    res.send("Feedback Page!")
})

feedback.post('/feedback', (req,res) => {
    try{
        const {Studentname,CourseName,FeedbackMsg}=req.body

        console.log("Student name: ",Studentname)
        console.log("Course name: ",CourseName)
        console.log("Feedback message: ",FeedbackMsg)

        return res.send("Feedback submitted successfully!")
    }
    catch(err){
        console.log(err)
        return res.send("Something went wrong!")
    }
})

export default feedback