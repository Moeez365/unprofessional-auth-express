import mongoose from "mongoose";

const connectDb = async() =>{
    try {
        await mongoose.connect("mongodb://localhost:27017/auth")
        console.log("database is connected")
    } catch (error) {
        console.log("Database connection error::::", console.log(error));
    }
}

export default connectDb;