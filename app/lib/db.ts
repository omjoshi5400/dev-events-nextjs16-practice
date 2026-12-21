import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        const mongoUri = process.env.MONGO_DB_URI;

        if (!mongoUri) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }

        await mongoose.connect(mongoUri);

        console.log('Database Connection Successfull');

    } catch (error) {
        console.error("Database Connection ERror: ", error);
    }
}
