import { Router } from "express";

const employee = Router()

employee.post("/", (req,res) => {
    try{
        const {EmpName,EmpId,Dept}=req.body

        console.log("Employee name: ",EmpName)
        console.log("Employee ID: ",EmpId)
        console.log("Department: ",Dept)

        return res.send("Successfully registered!")
    }
    catch(err){
        console.log(err)
        return res.send("Something went wrong!")
    }
})

export default employee