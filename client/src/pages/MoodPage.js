import React, { useState, useEffect } from 'react';
import moodService from '../services/moodService'; // Import the service

const MoodPage = () => {
    const [moods, setMoods] = useState([]);
    const moodEmojis = {'Happy': '😊', 'Calm': '😌', 'Okay': '😐', 'Sad': '😢', 'Anxious': '😟'};

    useEffect(() => {
        fetchMoods();
    }, []);

    const fetchMoods = async () => {
        try {
            const data = await moodService.getMoods();
            setMoods(data);
        } catch (error) {
            console.error("Failed to fetch moods:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await moodService.deleteMood(id);
            // Refresh the list by filtering out the deleted mood
            setMoods(moods.filter(mood => mood._id !== id));
        } catch (error) {
            console.error("Failed to delete mood:", error);
        }
    };

    return (
        <div>
            <h2>Your Mood History</h2>
            <div id="mood-history-container">
                {moods.length > 0 ? moods.map(mood => (
                    <div key={mood._id} className="mood-entry">
                        <h3>
                            {new Date(mood.createdAt).toLocaleDateString()} - 
                            Feeling {mood.mood} {moodEmojis[mood.mood]}
                        </h3>
                        <p>{mood.text}</p>
                        <button 
                            onClick={() => handleDelete(mood._id)} 
                            className="delete-btn"
                        >
                            Delete
                        </button>
                    </div>
                )) : <p>No mood entries yet. Go to the Home page to add one!</p>}
            </div>
        </div>
    );
};

export default MoodPage;