import jwt from "jsonwebtoken";

function authenticate(req,res,next){
    try{
        const cookie = req.headers.cookie;
        
        if(cookie){
        const [name,token] = cookie.trim().split("=")
        console.log(name)
        console.log(token)

            if(name == 'authToken'){
                const decode = jwt.verify(token,process.env.SECRET_KEY)
                console.log(decode)

                req.name = decode.UserName
                req.role = decode.UserRole
                return next()
            }
            return res.status(401).json({msg:"Unautherized access!"})
        }
        return res.status(404).json({msg:"Cookies not found!"})
    }
    catch(err){
        return res.status(500).json({msg:"Something went wrong!"})
    }
}

export {authenticate}