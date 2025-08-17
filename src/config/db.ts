import mongoose from "mongoose";
const url = "mongodb+srv://admin:Nmt022052001.@cluster0.04yufqe.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
export const connectDB = async () => {

    try {
        await mongoose.connect(url);
        console.log(`Thanh cong`);
    } catch {
        console.error(" MongoDB connection error:", Error);
        process.exit(1);
    }
};
export default connectDB ;