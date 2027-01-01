const mongoose = require('mongoose');

const projectScheme = new mongoose.Schema({
   title: {type: String, require:true}, 
   description: {type: String, require: true}, 
   techStack: [{type: String}], 
   githubUrl: {type: String}, 
   demoUrl: {type: String}
}, { timestamps: true } ); 

// const projectSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: { type: String, required: true },
//   techStack: [{ type: String }],
//   githubUrl: { type: String },
//   demoUrl: { type: String }
// }, { timestamps: true });


module.exports = mongoose.model('Project', projectScheme);

