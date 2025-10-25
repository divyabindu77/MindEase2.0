const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
    mood: {
        type: String,
        required: true,
        enum: ['Happy', 'Calm', 'Okay', 'Sad', 'Anxious'] // Ensures only these values are accepted
    },
    text: {
        type: String,
        default: ''
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

const Mood = mongoose.model('Mood', moodSchema);
module.exports = Mood;