const Mood = require('../models/moodModel');

// --- CREATE a new mood entry ---
// POST /api/moods
exports.createMood = async (req, res) => {
    try {
        const { mood, text } = req.body;
        if (!mood) {
            return res.status(400).json({ message: 'Mood is a required field.' });
        }
        const newMood = new Mood({ mood, text });
        await newMood.save();
        res.status(201).json(newMood);
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// --- READ all mood entries ---
// GET /api/moods
exports.getAllMoods = async (req, res) => {
    try {
        const moods = await Mood.find().sort({ createdAt: -1 }); // Get newest first
        res.status(200).json(moods);
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// --- UPDATE a mood entry ---
// PUT /api/moods/:id
exports.updateMood = async (req, res) => {
    try {
        const { mood, text } = req.body;
        const updatedMood = await Mood.findByIdAndUpdate(
            req.params.id, 
            { mood, text },
            { new: true } // Return the updated document
        );
        if (!updatedMood) {
            return res.status(404).json({ message: 'Mood entry not found.' });
        }
        res.status(200).json(updatedMood);
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// --- DELETE a mood entry ---
// DELETE /api/moods/:id
exports.deleteMood = async (req, res) => {
    try {
        const deletedMood = await Mood.findByIdAndDelete(req.params.id);
        if (!deletedMood) {
            return res.status(404).json({ message: 'Mood entry not found.' });
        }
        res.status(200).json({ message: 'Mood entry deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};