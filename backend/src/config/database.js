import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectioninstance = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit the process with an error code
  }
};
export default connectDB;
