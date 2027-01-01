const Post = require('../models/Post'); 

exports.getPosts = async(req, res) => {
   try {
      const posts = await Post.find(); 
      res.json(posts);
   } catch(error){
      res.status(500).json({message: error.message});
   }
};

exports.createPost = async (req, res) => {
   try{
      const newPost = new Post(req.body); 
      const savePost = await newPost.save(); 
      res.status(201).json(savePost); 
   } catch(error) {
      res.status(400).json({message: error.message});
   }
} ;