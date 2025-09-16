// Import necessary modules
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import projectRoutes from "./routes/projectRoutes.js";

// Load environment variables from .env file
dotenv.config();

// Connect to the MongoDB database
connectDB();

// Initialize the Express app
const app = express();

// Enable CORS to allow requests from your frontend
app.use(cors());

// Enable Express to parse JSON request bodies
app.use(express.json());

// Define the API routes for projects
app.use("/api/projects", projectRoutes);

// Simple route to check if the server is running
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Define the port for the server
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

