import userModel from "../models/userModel.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import transporter from "../config/nodemailer.js"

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
        const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'});

        //5. Put the token inside the cookie and then send it.
        res.cookie('token', token, {
            httpOnly: true,     //This prevents javascript in the browser from reading the cookie
            secure: process.env.NODE_ENV === 'production',    //ensure that it uses https in production environment
            samesite: process.env.NODE_ENV === 'production' ? 'none': 'strict', 
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        //6. Send the welcome email
        const mailOption = ({
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "Welcome to AGRILINK",
            text: `Welcome to AGRILINK. Your account has been created with email ${email}`
        });
        await transporter.sendMail(mailOption);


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

    //2. If user exists, compare the passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.json({success:false, message: "Invalid Password"});
    }

    //3. If user exists and passwords match then create a token 
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

    //4. Put the token inside a cookie
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        samesite: process.env.NODE_ENV === 'production' ? 'none': 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    //5. Return a success message
    return res.json({success: true, message: "Login Successful"});
    
    } catch (error) {
        return res.json({success:false, message: error.message});
    }
}

export const logout = async (req, res) => {
    //Here we don't need anything from the req.body. We just need to clear the cookie
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            samesite: process.env.NODE_ENV === 'production' ? 'none': 'strict'
        });

        return res.json({success: true, message: "Logout Successful"});        
    } catch (error) {
        return res.json({success: false, message: error.message});
    }
}

export const sendVerifyOtp = async (req, res) => {
    //1. Obtain the user's id 
    try {
        const userId = req.userId;
    //2. Find the user in the database
        const user = await userModel.findById(userId);

    //3. Check if the user is verified
        if(user.isAccountVerified){
            return res.json({success: false, message: "Account already veriified"});
        }

    //4. If the user is not verified then create the otp and save the user details in the database
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 15 * 60 * 1000;

        await user.save();

    //5. Now send the user this verify otp
        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Verify Yuor Email",
            text: `Your otp is ${otp}. Use it to verify your account`
        }
        await transporter.sendMail(mailOption);

        res.json({success:true, message: "Verification Email Sent Successfully"});
        
    } catch (error) {
        return res.json({success: false, message: error.message});        
    }
}

export const verifyEmail = async (req, res) => {

    try {
        //1. Get the otp and the user Id
        const {otp} = req.body || {};
        const userId = req.userId;    //This is extracted from the middleware

        if(!otp || !userId){
            return res.json({success:false, message: "Missing Details"});
        }

        //2. Check if the user exists
        const user = await userModel.findById(userId);
        if(!user){
            return res.json({success: false, message: "User Not Found"});
        }

        //3. Check if the otp is valid
        if(user.verifyOtp = '' || user.verifyOtp !== otp){
            return res.json({success:false, message: "Invalid OTP"});
        }

        if(Date.now() > user.verifyOtpExpireAt ){
            return res.json({success:false, message: "OTP Expired"});
        }

        //4. Now set the user as authenticated
        user.isAccountVerified = true;

        //5. Reset the user details in the database and save the details
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;

        //6. Save the user 
        await user.save();

        //7.Return a success message
        return res.json({success: true, message: "User Verified Successfully"});

    } catch (error) {
        return res.json({success: false, message: error.message});
    }
}

//Write a controller function to check the user details

