import axios from 'axios';

const API_URL = 'http://localhost:5000/api/moods/';

// Create a new mood entry
const createMood = async (moodData) => {
    const response = await axios.post(API_URL, moodData);
    return response.data;
};

// Get all mood entries
const getMoods = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Delete a mood entry
const deleteMood = async (id) => {
    const response = await axios.delete(API_URL + id);
    return response.data;
};

const moodService = {
    createMood,
    getMoods,
    deleteMood,
};

export default moodService;