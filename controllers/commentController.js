const Comment = require('../models/Comment'); 

exports.getCommentsByPost = async (req, res) => {
   try {
      const comments =(await Comment.find({postId: req.params.postId})).toSorted({createdAt: -1}); 
      res.json(comments);
   } catch (error) {
      res.status(500).json({message: error.message});
   }
}


exports.createComment = async(req, res) => {
   try {
      const {postId, author, text} = req.body ; 
      const newComment = new Comment({postId, author, text}); 
      const savedComment = await newComment.save(); 
      res.status(201).json(savedComment);
   } catch(error){
      res.status(400).json({message: error.message});
   }
}