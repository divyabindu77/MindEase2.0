import React, { useState, useEffect } from 'react';
import journalService from '../services/journalService';

const JournalPage = () => {
    const [entries, setEntries] = useState([]);
    const [content, setContent] = useState('');

    useEffect(() => {
        fetchJournals();
    }, []);

    const fetchJournals = async () => {
        try {
            const data = await journalService.getJournals();
            setEntries(data);
        } catch (error) {
            console.error("Failed to fetch journal entries:", error);
        }
    };

    const handleSaveEntry = async () => {
        if (!content.trim()) {
            alert('Journal entry cannot be empty.');
            return;
        }
        try {
            await journalService.createJournal({ content });
            setContent(''); // Clear the textarea
            fetchJournals(); // Refresh the list of entries
        } catch (error) {
            console.error("Failed to save entry:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await journalService.deleteJournal(id);
            fetchJournals(); // Refresh the list
        } catch (error) {
            console.error("Failed to delete entry:", error);
        }
    };

    return (
        <div className="journal-container">
            <h2>My Private Journal 📝</h2>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write all your thoughts..."
            />
            <button onClick={handleSaveEntry}>Save Journal Entry</button>

            <div className="journal-history">
                <h3>Past Entries</h3>
                {entries.length > 0 ? entries.map(entry => (
                    <div key={entry._id} className="journal-entry">
                        <p className="entry-date">
                            {new Date(entry.createdAt).toLocaleString()}
                        </p>
                        <p className="entry-content">{entry.content}</p>
                        <button 
                            onClick={() => handleDelete(entry._id)} 
                            className="delete-btn"
                        >
                            Delete
                        </button>
                    </div>
                )) : <p>No journal entries yet.</p>}
            </div>
        </div>
    );
};

export default JournalPage;