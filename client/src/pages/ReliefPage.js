import React from 'react';
import { Link } from 'react-router-dom'; // Make sure Link is imported
import { FiWind, FiPauseCircle, FiMusic, FiClock } from 'react-icons/fi';
import './ReliefPage.css';

const ReliefPage = () => {
    // The handleStartExercise function is no longer needed, as we are using Links for navigation.

    return (
        <div className="relief-page-container">
            <div className="relief-header">
                <h2>Relief Exercises 🧘</h2>
                <p>Take a moment for yourself. Choose an exercise to find your calm.</p>
            </div>

            <div className="relief-grid">
                {/* Card 1: Breathing Exercise - NOW A CORRECT LINK */}
                <div className="relief-card">
                    <div className="card-icon breathing">
                        <FiWind size={32} />
                    </div>
                    <h3>Breathing Exercise</h3>
                    <p>4-4-4 boxed breathing technique</p>
                    <Link to="/relief/breathing" className="main-button">
                        Start Breathing
                    </Link>
                </div>

                {/* Card 2: Guided Meditation */}
                <div className="relief-card">
                    <div className="card-icon meditation">
                        <FiPauseCircle size={32} />
                    </div>
                    <h3>Guided Meditation</h3>
                    <p>Peaceful guided meditation session</p>
                    {/* This is now a Link as well */}
                    <Link to="/relief/meditation" className="main-button">
                        Start Guided Meditation
                    </Link>
                </div>

                {/* Card 3: Relaxation Music */}
                <div className="relief-card">
                    <div className="card-icon music">
                        <FiMusic size={32} />
                    </div>
                    <h3>Relaxation Music</h3>
                    <p>Listen to calming music</p>
                    <Link to="/relief/music" className="main-button">
                        Start Relaxation Music
                    </Link>
                </div>

                {/* Card 4: Meditation Timer */}
                <div className="relief-card">
                    <div className="card-icon timer">
                        <FiClock size={32} />
                    </div>
                    <h3>Meditation Timer</h3>
                    <p>Set your own meditation timer</p>
                    <Link to="/relief/timer" className="main-button">
                        Start Meditation Timer
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ReliefPage;