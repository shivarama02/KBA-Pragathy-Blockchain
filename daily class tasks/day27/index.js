import express, { json } from "express"
import dotenv from "dotenv"
import router from "./route/register.js"
import employee from "./route/employee.js"
import course from "./route/course.js"
import book from "./route/book.js"
import order from "./route/order.js"
import product from "./route/product.js"
import feedback from "./route/feedback.js"

const app = express()
dotenv.config()
app.listen(process.env.PORT, () => {
    console.log("App listening to the port number ",process.env.PORT)
})

app.use(json())
app.use("/register",router)
app.use("/employee",employee)
app.use("/course",course)
app.use("/book",book)
app.use("/order",order)
app.use("/product",product)
app.use("/feedback",feedback)