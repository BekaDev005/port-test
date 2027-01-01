const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
   title: {type: String, required: true}, 
   content: {type: String, required: true}, 
   tags:[ {type: String} ], 
   category: {type: String}, 
   readTime: {type: String}
}, {timestamps: true}); 

module.exports= mongoose.model('Post', postSchema) ;