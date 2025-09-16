// Import mongoose to interact with the MongoDB database
import mongoose from "mongoose";
// Import dotenv to load environment variables from the .env file
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the URI from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options are now deprecated in newer versions of Mongoose, but are included for compatibility
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Exit the process with a failure code
    process.exit(1);
  }
};

export default connectDB;
