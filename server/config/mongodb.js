import mongoose from "mongoose";

const connectDB = async(req, res) => {
    try {
        //1.Set up the listener
        mongoose.connection.on('connected',() => 
            console.log("Database connected"));
        //2. Connect to mongoDB database
        await mongoose.connect(`${process.env.MONGODB_URI}/AgriLink`);
    } catch (error) {
        console.log("Database connection failed", error.message)
    }
}


export default connectDB;