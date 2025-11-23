import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import WorkoutPage from './pages/WorkoutPage';
import ProgressPage from './pages/ProgressPage';
import HistoryPage from './pages/HistoryPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState({ page: 'home' });
  const [workouts, setWorkouts] = useState([]);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    totalMinutes: 0,
    weekWorkouts: 0,
    weekCalories: 0,
    avgPerDay: 0
  });

  const updateStats = (workout) => {
    setStats(prev => ({
      ...prev,
      totalWorkouts: prev.totalWorkouts + 1,
      totalCalories: prev.totalCalories + workout.totalCalories,
      totalMinutes: prev.totalMinutes + Math.floor(workout.totalDuration / 60),
      weekWorkouts: prev.weekWorkouts + 1,
      weekCalories: prev.weekCalories + workout.totalCalories,
      avgPerDay: Math.floor((prev.weekCalories + workout.totalCalories) / 7)
    }));
  };

  const renderPage = () => {
    switch (currentPage.page) {
      case 'workout':
        return <WorkoutPage workout={currentPage.data} setCurrentPage={setCurrentPage} updateStats={updateStats} />;
      case 'progress':
        return <ProgressPage setCurrentPage={setCurrentPage} stats={stats} />;
      case 'history':
        return <HistoryPage setCurrentPage={setCurrentPage} stats={stats} />;
      default:
        return (
          <HomePage 
            setCurrentPage={setCurrentPage} 
            workouts={workouts}
            setWorkouts={setWorkouts}
            stats={stats}
          />
        );
    }
  };

  return renderPage();
}





