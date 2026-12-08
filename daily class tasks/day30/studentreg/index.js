import express, {json} from "express"
import dotenv from "dotenv"
import router from "./router/router.js"


const app = express()
dotenv.config()

app.use(json())
app.use('/',router)

app.listen(process.env.PORT,() => {
    console.log("App is listening to the port number ",process.env.PORT)
})