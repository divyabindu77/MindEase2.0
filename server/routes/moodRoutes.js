const express = require('express');
const router = express.Router();
const { 
    createMood, 
    getAllMoods, 
    updateMood, 
    deleteMood 
} = require('../controllers/moodController');

// GET all mood entries & POST a new mood entry
router.route('/')
    .get(getAllMoods)
    .post(createMood);

// UPDATE and DELETE a specific mood entry
router.route('/:id')
    .put(updateMood)
    .delete(deleteMood);

module.exports = router;