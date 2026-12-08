import userModel from "../models/userModel.js";

export const register = async(req, res) => {
    const {firstName, lastName, email, password} = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.json({success:false, message: "All Fields are required"});
    }

    try {
        

    } catch (error) {
        return res.json({success:false, message: error.message});
    }

}





