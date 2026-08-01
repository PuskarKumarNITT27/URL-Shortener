
import mongoose from "mongoose";

const connectDB = async() => {
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`MongoDB Connected , Host: ${conn.connection.host}`);
    }catch(err){
        console.error(`Error in connecting with MongoDB`);
        process.exit(1);
    }
}

export default connectDB;