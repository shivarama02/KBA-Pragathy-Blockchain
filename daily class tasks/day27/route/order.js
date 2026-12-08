import { Router } from "express";

const order = Router()

order.post("/", (req,res) => {
    try{
        const {CustomerName,ProductName,Quantity,DeliveryAddress}=req.body

        console.log("Customer name: ",CustomerName)
        console.log("Product name: ",ProductName)
        console.log("Quantity: ",Quantity)
        console.log("Delivery address: ",DeliveryAddress)

        return res.send("Order placed successfully!")
    }
    catch(err){
        console.log(err)
        return res.send("Something went wrong!")
    }
})

export default order