
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI;

        if (!mongoURI) {
            throw new Error("MONGODB_URI is missing in .env file");
        }

        // Remove trailing slashes to prevent invalid MongoDB namespaces
        const cleanURI = mongoURI.replace(/\/+$/, "");

        const connectionInstance = await mongoose.connect(
            `${cleanURI}/${DB_NAME}`
        );

        console.log(
            `MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
        );
        console.log(`Database: ${DB_NAME}`);

    } catch (error) {
        console.error("MONGODB connection FAILED:", error.message);
        process.exit(1);
    }
};

export default connectDB;
