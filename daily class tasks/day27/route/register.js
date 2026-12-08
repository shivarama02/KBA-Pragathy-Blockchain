import { Router } from "express";

const router = Router()

router.post("/", (req,res) => {
    try{
        const {Studentname,Email,Course}=req.body

        console.log("Student name: ",Studentname)
        console.log("Email ID: ",Email)
        console.log("Course: ",Course)

        return res.send("Successfully registered!")
    }
    catch(err){
        console.log(err)
        return res.send("Something went wrong!")
    }
})

export default router