// Import Express and initialize the router
import express from "express";
// Import the Mongoose model for Project
import Project from "../models/Project.js";

const router = express.Router();

// @desc    Get all projects
// @route   GET /api/projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find({});
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Add a new project
// @route   POST /api/projects
router.post("/", async (req, res) => {
  const { name, description, dashboardImage, skills, githubLink } = req.body;

  const project = new Project({
    name,
    description,
    dashboardImage,
    skills,
    githubLink,
  });

  try {
    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Update a project
// @route   PUT /api/projects/:id
router.put("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      project.name = req.body.name || project.name;
      project.description = req.body.description || project.description;
      project.dashboardImage =
        req.body.dashboardImage || project.dashboardImage;
      project.skills = req.body.skills || project.skills;
      project.githubLink = req.body.githubLink || project.githubLink;

      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404).json({ message: "Project not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a project
// @route   DELETE /api/projects/:id
router.delete("/:id", async (req, res) => {
  try {
    const result = await Project.findByIdAndDelete(req.params.id);

    if (result) {
      res.json({ message: "Project removed" });
    } else {
      res.status(404).json({ message: "Project not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
