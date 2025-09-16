// Import mongoose to define the schema and model
import mongoose from "mongoose";

// Define the project schema
const projectSchema = mongoose.Schema({
  // Project name field
  name: {
    type: String,
    required: true,
  },
  // Project description field
  description: {
    type: String,
    required: true,
  },
  // URL for the project's dashboard image
  dashboardImage: {
    type: String,
    required: true, 
  },
  // Array of skills required for the project
  skills: {
    type: [String],
    required: true,
  },
  // URL for the GitHub repository
  githubLink: {
    type: String,
    required: true,
  },
});

// Create and export the Project model
const Project = mongoose.model("Project", projectSchema);

export default Project;
