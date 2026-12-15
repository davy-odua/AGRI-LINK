import mongoose, { Schema } from "mongoose";
//In this file, create the userschema and use it to create the user model which will define the structure
//of how users data will be stored in the database

const userSchema = new Schema({
    firstName: {type:String, required: true},
    lastName: {type:String, required: true},
    email: {type:String, required:true, unique:true, lowercase:true, trim:true},
    password: {type:String, required:true},
    verifyOtp: {type:String, default:''},
    verifyOtpExpireAt: {type:Number, default:0},
    isAccountVerified: {type:Boolean, default:false},
    resetOtp: {type:String, default: ''},
    resetOtpExpireAt: {type:Number, default:0}
}, {timestamps: true});


//Now using the above schema create the user Model
//Tell mongoose to search for any model named user and if it does not find it, it should create a model named user
const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel;