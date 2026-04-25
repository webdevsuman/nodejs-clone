const jwt=require('jsonwebtoken');

const AuthCheckAuthor=async(req,res,next)=>{
    const token=req?.body?.token||req?.query?.token||req?.headers['x-access-token']||req?.headers['authorization'];
    if(!token){
        return res.status(400).json({
            status:false,
            message:'Token is required for authentication'
        })
    }
    try{
        const decoded = jwt.verify(
          token,
          process.env.JWT_AUTHOR_SECRECT || "AUTHORSECRET",
        );
        req.author=decoded;
        console.log('afterlogin user', req.author);
    }catch(err){
        return res.status(400).json({
            status:false,
            message:"invalid token"
        })
    }
    return next();
}




module.exports=AuthCheckAuthor
