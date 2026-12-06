import mongoose from "mongoose";

const connectDB = async(req, res) => {
    try {
        //1.Set up the listener
        mongoose.connection.on('connected', console.log("Database connected"))
        //2. Connect to mongoDB database
        mongoose.connect(``)


    } catch (error) {
        console.log("Database connection error", error.message)
    }
}


export default connectDB;