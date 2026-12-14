import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";

export const register = async(req, res) => {
    const {firstName, lastName, email, password} = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.json({success:false, message: "All Fields are required"});
    }

    try {
        //1. Check if the user exists in the database.
        const existing = await userModel.findOne({email});
        if(existing){
            return res.json({success: false, message: "User Already Exists"});
        }
        //2. If user does not exist then hash the password and save it in the database
        const hashedPassword = await bcrypt.hash(password, 10);

        //3. Create a new user and save the user in the database
        const user = await new userModel({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });

        await user.save();
        
        //4. Create a token and then put it in the cookie and send it inside the cookie
        const token = String(Math.floor(100000 + Math.random() * 900000));


        //Return a success message
        res.json({success: true, message: "User Registered Successfylly"});

    } catch (error) {
        return res.json({success:false, message: error.message});
    }
}


export const login = async (req, res) => {
    const {email, password} = req.body;
    if(!email || !password){
        return res.json({success:false, message: "All fields are required"})
    }

    try {
    //1. Check if the user exists
    const user = await userModel.findOne({email});
    if(!user){
        return res.json({success: false, message: "User does not exist"});
    }
        
    } catch (error) {
        return res.json({success:false, message: error.message});
    }
}







