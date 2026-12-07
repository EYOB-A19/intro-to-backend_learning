import dotenv from "dotenv";
import connectDB from "./congig/database.js";
import app from "./src/app.js";
dotenv.config({
  path: "./.env",
});

const startserver = async () => {
  try {
    await connectDB();
    app.on("error", (err) => {
      console.error("Error starting the server:", err);
    });
    app.listen(process.env.port || 8000, () => {
      console.log(`Server is running on port 8000:${process.env.port}`);
    });
  } catch (error) {
    console.log ("MongoDB connection failed", error);
  }
};
startserver();
