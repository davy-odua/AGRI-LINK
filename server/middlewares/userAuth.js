import jwt from "jsonwebtoken"

const userAuth = async (req, res, next) => {
    //1. We need to find the token
    const {token} = req.cookies;
    if(!token){
        return res.json({success:false, message: "Unauthorized Access. Login Again"});
    }
    try {
    //2. Decode the token to find the user's id since we created the token using the user's id
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    //3. Assign the token to the request
    if(tokenDecode.id){
        req.userId = tokenDecode.id;
    }else{
        return res.json({success:false, message: "Unauthorised Access. Login Again"});
    }

    next();

    } catch (error) {
        return res.json({success: true, message: error.message});
    }
}

export default userAuth;