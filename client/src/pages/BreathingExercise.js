import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import './BreathingExercise.css';

const BreathingExercise = () => {
    const [phase, setPhase] = useState('Get Ready...');
    const [count, setCount] = useState(4);
    const [isActive, setIsActive] = useState(false);
    const [isGrowing, setIsGrowing] = useState(false);

    const phases = ['Breathe In', 'Hold', 'Breathe Out', 'Hold'];

    useEffect(() => {
        let interval;
        if (isActive) {
            // Set initial state for the animation cycle
            setPhase('Breathe In');
            setIsGrowing(true);
            setCount(4);
            let currentPhaseIndex = 0;
            let currentCount = 4;

            interval = setInterval(() => {
                currentCount--;
                setCount(currentCount);

                if (currentCount === 0) {
                    currentPhaseIndex = (currentPhaseIndex + 1) % 4;
                    const nextPhase = phases[currentPhaseIndex];
                    setPhase(nextPhase);
                    
                    // Control the circle growth/shrink
                    if (nextPhase === 'Breathe In') {
                        setIsGrowing(true);
                    } else if (nextPhase === 'Breathe Out') {
                        setIsGrowing(false);
                    }
                    
                    currentCount = 4; // Reset timer for next phase
                    setCount(4);
                }
            }, 1000);
        }

        // Cleanup function to clear the interval
        return () => clearInterval(interval);
    }, [isActive]); // Rerun effect only when isActive changes

    const handleStartStop = () => {
        if (!isActive) {
            setIsActive(true);
        } else {
            setIsActive(false);
            setPhase('Get Ready...');
            setIsGrowing(false);
        }
    };

    return (
        <div className="breathing-container">
            <Link to="/relief" className="back-link"><FiArrowLeft /> Back to Relief</Link>
            
            <div className={`breathing-circle ${isGrowing ? 'growing' : ''}`}>
                <div className="breathing-text">
                    <p>{phase}</p>
                    {isActive && <h1>{count}</h1>}
                </div>
            </div>

            <button className="main-button" onClick={handleStartStop}>
                {isActive ? 'Stop' : 'Start Breathing'}
            </button>
        </div>
    );
};

export default BreathingExercise;