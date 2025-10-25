const express = require('express');
const router = express.Router();
const {
    createJournalEntry,
    getAllJournalEntries,
    deleteJournalEntry
} = require('../controllers/journalController');

router.route('/')
    .get(getAllJournalEntries)
    .post(createJournalEntry);

router.route('/:id')
    .delete(deleteJournalEntry);

module.exports = router;