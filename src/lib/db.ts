import mongoose from "mongoose";

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log("Connected to database");
        return mongoose.connection;
    } catch (error) {
        console.error(error);
        throw new Error("Failed to connect to database");
    }
};
