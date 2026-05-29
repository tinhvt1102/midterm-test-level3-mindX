import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log('Connected to MongoDB succesfully');
    } catch(error) {
        console.error('MongoDB connection error', error);
        process.exit(1); 
    }
};
export default connectDB;