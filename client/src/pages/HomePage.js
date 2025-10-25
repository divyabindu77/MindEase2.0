import React, { useState } from 'react';
import moodService from '../services/moodService';
import { toast } from 'react-toastify';
import './HomePage.css';

const moodIcons = {
    Happy: '😊',
    Sad: '😢',
    Anxious: '😟',
    Angry: '😠',
    Calm: '😌'
};

const HomePage = () => {
    const [selectedMood, setSelectedMood] = useState('');
    const [text, setText] = useState('');
    const [isWriting, setIsWriting] = useState(false);

    // Save mood with note
    const handleSaveWithNote = async () => {
        if (!selectedMood) return;
        try {
            await moodService.createMood({ mood: selectedMood, text });
            toast.success('Your feelings have been recorded!');
            setSelectedMood('');
            setText('');
            setIsWriting(false);
        } catch (error) {
            toast.error('Failed to save mood entry.');
            console.error('Failed to save mood:', error);
        }
    };

    // Quick save mood
    const handleQuickSave = async () => {
        if (!selectedMood) return;
        try {
            await moodService.createMood({ mood: selectedMood, text: '' });
            toast.success('Mood saved!');
            setSelectedMood('');
        } catch (error) {
            toast.error('Failed to save mood entry.');
            console.error('Failed to quick save mood:', error);
        }
    };

    // Redirect to mental health test (change link as needed)
    const handleMentalHealthTest = () => {
        window.location.href = '/mental-health-test'; 
    };

    return (
        <div className="homepage-container">
            <div className="mood-input-card">
                <h2>Welcome to MindEase</h2>
                {!isWriting ? (
                    <>
                        <p>How are you feeling today?</p>
                        <div className="mood-selectors">
                            {Object.keys(moodIcons).map((mood) => (
                                <div
                                    key={mood}
                                    className={`mood-selector ${selectedMood === mood ? 'selected' : ''}`}
                                    onClick={() => setSelectedMood(mood)}
                                >
                                    <div className="mood-icon-circle">{moodIcons[mood]}</div>
                                    <span>{mood}</span>
                                </div>
                            ))}
                        </div>

                        {selectedMood && (
                            <div className="action-buttons">
                                <button className="secondary-button" onClick={handleQuickSave}>
                                    Save Mood
                                </button>
                                <button className="main-button" onClick={() => setIsWriting(true)}>
                                    Add a Note
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="mood-entry-form">
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Share what's on your mind... Let it all out. This is your safe space."
                            autoFocus
                        />
                        <div className="form-buttons">
                            <button className="secondary-button" onClick={() => setIsWriting(false)}>
                                Cancel
                            </button>
                            <button className="main-button" onClick={handleSaveWithNote}>
                                Save My Feelings
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Help Section */}
            <div className="help-section">
                <h3>What would you like help with today?</h3>
                <div className="help-grid">
                    <div className="help-box">Anxiety</div>
                    <div className="help-box">Depression</div>
                    <div className="help-box">Time Management</div>
                    <div className="help-box">Sleep Disturbances</div>
                </div>

                {/* === New Mental Health Test Section === */}
                <div className="mental-health-test">
                    <p className="mental-health-text">
                        Not sure about your mental health? <br />
                        Take the test to know whether it's anxiety or depression.
                    </p>
                    <button className="main-button" onClick={handleMentalHealthTest}>
                        Take Mental Health Test
                    </button>
                </div>
                {/* === End New Section === */}
            </div>
        </div>
    );
};

export default HomePage;
