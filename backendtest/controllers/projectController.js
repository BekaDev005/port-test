const Project = require('../models/Project'); 

exports.getProjects = async(req, res) => {
   try {
      const projects = await Project.find() ;
      res.json(projects); 
   } catch (error) {
      res.status(500).json({message: error.message});
   }
};

exports.creatProject = async(req, res) => {
   try{
      const newProject = new Project(req.body); 
      const saveProject = await newProject.save(); 
      res.status(201).json(saveProject);
   } catch(error) {
      res.status(400).json({message: error.message});
   }
};

