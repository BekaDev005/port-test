const express = require('express')
const router = express.Router(); 
const {getPostsm, createPost, getPosts} = require('../controllers/postController'); 

router.get('/', getPosts); 
router.post('/', createPost); 

module.exports = router; 
