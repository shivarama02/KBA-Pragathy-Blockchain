import express, { json, Router } from "express"
import dotenv from "dotenv"
import router from "./router/router.js"
import admin from "./router/adminroute.js"
import { authenticate } from "./middleware/auth.js"

const app = express()
dotenv.config()

app.use(json())
app.use('/',router)
app.use('/course',authenticate,admin)

app.listen(process.env.PORT,() => {
    console.log("app is listening to port number ",process.env.PORT)
})