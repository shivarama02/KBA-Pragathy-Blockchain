import { Router } from "express";

const product = Router()

product.get("/", (req,res) => {
    const products = {
        ProductName: 'laptop',
        Price: '₹60,000',
        Quantity: 5
    }
    res.json(products)
})
export default product