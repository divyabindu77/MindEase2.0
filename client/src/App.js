import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar'; // Assume you have a Navbar component
import HomePage from './pages/HomePage';
import MoodPage from './pages/MoodPage';
import JournalPage from './pages/JournalPage';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ReliefPage from './pages/ReliefPage';
import BreathingExercise from './pages/BreathingExercise';
// Import other pages like ReliefPage, JournalingPage etc.

function App() {
    return (
        <Router>
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/mood" element={<MoodPage />} />
                    <Route path="/journaling" element={<JournalPage />} />
                    <Route path="/relief" element={<ReliefPage />} />
                    <Route path="/relief/breathing" element={<BreathingExercise />} />
                    {/* Add routes for other pages here */}
                </Routes>
            </main>
            <ToastContainer 
                position="bottom-right"
                autoClose={3000}
                hideProgressBar={false}
            />
        </Router>
    );
}

export default App;