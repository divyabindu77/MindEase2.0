const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
    content: {
        type: String,
        required: [true, 'Journal entry cannot be empty.']
    }
    // We can add a user reference later
    // user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
    timestamps: true // Adds createdAt and updatedAt
});

const Journal = mongoose.model('Journal', journalSchema);
module.exports = Journal;