import axios from 'axios';

const API_URL = 'http://localhost:5000/api/journals/';

// Create a new journal entry
const createJournal = async (journalData) => {
    const response = await axios.post(API_URL, journalData);
    return response.data;
};

// Get all journal entries
const getJournals = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Delete a journal entry
const deleteJournal = async (id) => {
    const response = await axios.delete(API_URL + id);
    return response.data;
};

const journalService = {
    createJournal,
    getJournals,
    deleteJournal,
};

export default journalService;