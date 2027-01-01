const express = require('express'); 
const router = express.Router();

const {getProjects, creatProject} = require('../controllers/projectController'); 

router.get('/', getProjects); 
router.post('/', creatProject); 

module.exports = router; 

