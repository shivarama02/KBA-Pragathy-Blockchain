import { Router } from "express";

const book = Router()

book.post("/", (req,res) => {
    try{
        const {BookTitle,AutherName,Price}=req.body

        console.log("Book Title: ",BookTitle)
        console.log("Auther Name: ",AutherName)
        console.log("Price: ",Price)

        return res.send("Successfully Added!")
    }
    catch(err){
        console.log(err)
        return res.send("Something went wrong!")
    }
})

export default book