const {Admin}=require('../db');
function adminMiddleware(req,res,next){
const username=req.headers.username;
const password=req.headers.password;
Admin.findOne({
    username:username,
    password:password,
}).then(function(value){
    if(value){
        next();
    }else{
        res.status(401).json({message:"Invalid username or password"});
    }
})
}
module.exports=adminMiddleware;