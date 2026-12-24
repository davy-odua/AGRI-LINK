import mongoose, { Schema } from "mongoose";

export const ROLES = ['farmer', 'buyer'];            // 'admin' is never selectable at sign-up
export const COUNTIES = ['Nakuru'];
export const SUB_COUNTIES = ['Rongai', 'Njoro', 'Naivasha', 'Molo', 'Nakuru Town'];

const userSchema = new Schema({
    username: {type:String, required: true, trim:true},
    email: {type:String, required:true, unique:true, lowercase:true, trim:true},
    phone: {type:String, required:true, unique:true, trim:true},   // stored as 2547XXXXXXXX
    password: {type:String, required:true},
    role: {type:String, enum:ROLES, required:true},
    county: {type:String, enum:COUNTIES, default:'Nakuru'},
    subCounty: {type:String, enum:SUB_COUNTIES, required:true},
    verifyOtp: {type:String, default:''},
    verifyOtpExpireAt: {type:Number, default:0},
    isAccountVerified: {type:Boolean, default:false},
    resetOtp: {type:String, default: ''},
    resetOtpExpireAt: {type:Number, default:0}
}, {timestamps: true});

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel;