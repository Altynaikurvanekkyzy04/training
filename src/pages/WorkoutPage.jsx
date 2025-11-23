import React, { useState, useEffect } from 'react';

export default function WorkoutPage({ workout, setCurrentPage, updateStats }) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(workout.exercises[0]?.duration || 0);
  const [isResting, setIsResting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (isPaused || isCompleted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (!isResting) {
            const restTime = workout.exercises[currentExerciseIndex].rest;
            setIsResting(true);
            return restTime;
          } else {
            setIsResting(false);
            if (currentExerciseIndex < workout.exercises.length - 1) {
              setCurrentExerciseIndex(prev => prev + 1);
              return workout.exercises[currentExerciseIndex + 1].duration;
            } else {
              setIsCompleted(true);
              updateStats(workout);
              return 0;
            }
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, isCompleted, isResting, currentExerciseIndex, workout, updateStats]);

  const progress = ((currentExerciseIndex + 1) / workout.exercises.length) * 100;
  const currentExercise = workout.exercises[currentExerciseIndex];

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#673ab7' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-5 text-center">
                <h4 className="mb-1">{workout.name}</h4>
                <p className="text-muted mb-4">
                  Упражнение {currentExerciseIndex + 1} из {workout.exercises.length}
                </p>

                <div className="progress mb-4" style={{ height: '8px' }}>
                  <div 
                    className="progress-bar"
                    style={{ 
                      width: `${progress}%`,
                      background: 'linear-gradient(90deg, #ff9800 0%, #f44336 100%)'
                    }}
                  ></div>
                </div>

                <div className="mb-4">
                  <div className="display-1 fw-bold text-warning mb-3">
                    {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                  </div>
                  <h3 className="mb-2">{isResting ? 'Отдыхайте' : currentExercise.name}</h3>
                  <div className="d-flex justify-content-center align-items-center gap-2 text-muted">
                    <i className="bi bi-fire"></i>
                    <span>{currentExercise.calories} ккал</span>
                  </div>
                </div>

                <div className="d-flex gap-2 justify-content-center">
                  <button 
                    className="btn btn-warning btn-lg px-5"
                    onClick={() => setIsPaused(!isPaused)}
                  >
                    <i className={`bi ${isPaused ? 'bi-play-fill' : 'bi-pause-fill'} me-2`}></i>
                    {isPaused ? 'Продолжить' : 'Пауза'}
                  </button>
                  <button 
                    className="btn btn-secondary btn-lg"
                    onClick={() => setCurrentPage({ page: 'home' })}
                  >
                    <i className="bi bi-x-lg me-2"></i>
                    Выход
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isCompleted && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-body text-center p-5">
                <h2 className="mb-3">🎉 Поздравляем!</h2>
                <p className="lead mb-4">Тренировка завершена!</p>
                <div className="mb-4">
                  <p className="mb-2">Сожжено калорий: <strong>{workout.totalCalories}</strong></p>
                  <p className="mb-2">Время: <strong>{Math.floor(workout.totalDuration / 60)} минут</strong></p>
                </div>
                <button 
                  className="btn btn-warning btn-lg w-100"
                  onClick={() => setCurrentPage({ page: 'home' })}
                >
                  Вернуться на главную
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}