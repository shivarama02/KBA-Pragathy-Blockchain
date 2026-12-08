function admincheck(req,res,next){
    if(req.role == 'admin'){
        return next()
    }
    else{
        return res.status(500).json({msg:"Unautherized access (admin only)!"})
    }
}
export default admincheck