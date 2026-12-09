import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";

export const register = async(req, res) => {
    const {firstName, lastName, email, password} = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.json({success:false, message: "All Fields are required"});
    }

    try {
        //Check if the user exists in the database. If the user exists then you cannot register him again
        const existing = await userModel.findOne({email});
        if(existing){
            return res.json({success: false, message: "User Already Exists"});
        }
        //If user does not exist then hash the password and save it in the database
        const hashedPassword = await bcrypt.hash(password, 10);
        
        

    } catch (error) {
        return res.json({success:false, message: error.message});
    }

}





