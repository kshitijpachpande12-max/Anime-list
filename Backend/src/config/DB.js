import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "node:dns";

if (process.env.VERCEL !== "1") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}
dotenv.config();

export async function ConnectDB() {
    try {
        await mongoose.connect(process.env.DB_url);
        console.log("Database connected successfully");   
    } catch (error) {
        console.error("Issue connecting to the database",error);
        process.exit(1);
    }
};