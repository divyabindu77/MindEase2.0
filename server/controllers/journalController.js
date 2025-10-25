const Journal = require('../models/journalModel');

// @desc    Create a new journal entry
// @route   POST /api/journals
exports.createJournalEntry = async (req, res) => {
    try {
        const { content } = req.body;
        if (!content) {
            return res.status(400).json({ message: 'Content is required.' });
        }
        const newEntry = new Journal({ content });
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// @desc    Get all journal entries
// @route   GET /api/journals
exports.getAllJournalEntries = async (req, res) => {
    try {
        const entries = await Journal.find().sort({ createdAt: -1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// @desc    Delete a journal entry
// @route   DELETE /api/journals/:id
exports.deleteJournalEntry = async (req, res) => {
    try {
        const deletedEntry = await Journal.findByIdAndDelete(req.params.id);
        if (!deletedEntry) {
            return res.status(404).json({ message: 'Journal entry not found.' });
        }
        res.status(200).json({ message: 'Journal entry deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};