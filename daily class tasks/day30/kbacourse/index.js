import express, { json, Router } from "express"
import dotenv from "dotenv"
import router from "./router/router.js"
import { authenticate } from "./middleware/auth.js"
import admincheck from "./middleware/admincheck.js"
import user from "./router/courseroute.js"
import { admin } from "./router/adminroute.js"

const app = express()
dotenv.config()

app.use(json())
app.use('/',router)
app.use('/user',authenticate,user)
app.use('/course',authenticate,admincheck,admin)

app.listen(process.env.PORT,() => {
    console.log("app is listening to port number ",process.env.PORT)
})