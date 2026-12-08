import userModel from "../models/userModel.js";

export const register = async(req, res) => {
    const {firstName, lastName, email, password} = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.json({success:false, message: "All Fields are required"});
    }

    try {
        //Check if the user exists in the database. If the user exists then you cannot register him again
        const user = await userModel.findOne({email});
        if(user){
            return res.json({success: false, message: "User Already Exists"});
        }

    } catch (error) {
        return res.json({success:false, message: error.message});
    }

}





