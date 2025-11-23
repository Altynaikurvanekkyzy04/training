import React, { useState, useEffect } from 'react';
import { MOCK_API_URL } from '../config/api';

export default function HomePage({ setCurrentPage, workouts, setWorkouts, stats }) {
  const [showModal, setShowModal] = useState(false);
  const [workoutName, setWorkoutName] = useState('');
  const [exercises, setExercises] = useState([]);
  const [currentExercise, setCurrentExercise] = useState({
    name: '',
    duration: 30,
    calories: 50,
    rest: 10
  });
  const [loading, setLoading] = useState(false);

  const loadWorkouts = async () => {
    if (!MOCK_API_URL) return;
    
    setLoading(true);
    try {
      const response = await fetch(MOCK_API_URL);
      if (response.ok) {
        const data = await response.json();
        setWorkouts(data);
      }
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkouts();
  }, []);

  const addExercise = () => {
    if (currentExercise.name) {
      setExercises([...exercises, { ...currentExercise, id: Date.now() }]);
      setCurrentExercise({ name: '', duration: 30, calories: 50, rest: 10 });
    }
  };

  const removeExercise = (id) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const saveWorkout = async () => {
    if (!workoutName || exercises.length === 0) return;

    const totalDuration = exercises.reduce((sum, ex) => sum + ex.duration + ex.rest, 0);
    const totalCalories = exercises.reduce((sum, ex) => sum + ex.calories, 0);

    const newWorkout = {
      name: workoutName,
      exercises: exercises,
      totalDuration,
      totalCalories,
      exerciseCount: exercises.length,
      createdAt: new Date().toISOString()
    };

    setLoading(true);
    
    if (MOCK_API_URL) {
      try {
        const response = await fetch(MOCK_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newWorkout)
        });
        
        if (response.ok) {
          await loadWorkouts();
        }
      } catch (error) {
        console.error('Ошибка сохранения:', error);
        alert('Ошибка при сохранении. Проверьте URL MockAPI в config/api.js');
      }
    } else {
      setWorkouts([...workouts, { ...newWorkout, id: Date.now() }]);
    }

    setLoading(false);
    setShowModal(false);
    setWorkoutName('');
    setExercises([]);
  };

  const deleteWorkout = async (id) => {
    setLoading(true);
    
    if (MOCK_API_URL) {
      try {
        const response = await fetch(`${MOCK_API_URL}/${id}`, { 
          method: 'DELETE' 
        });
        
        if (response.ok) {
          await loadWorkouts();
        }
      } catch (error) {
        console.error('Ошибка удаления:', error);
      }
    } else {
      setWorkouts(workouts.filter(w => w.id !== id));
    }
    
    setLoading(false);
  };

  const startWorkout = (workout) => {
    setCurrentPage({ page: 'workout', data: workout });
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="bg-white shadow-sm py-3 mb-4">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="d-flex align-items-center gap-2 mb-2 mb-md-0">
              <span style={{ fontSize: '2rem' }}>🏋️</span>
              <div>
                <h1 className="h4 mb-0">Планировщик тренировок</h1>
                <p className="text-muted small mb-0">Создавайте программы и отслеживайте прогресс</p>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" onClick={() => setCurrentPage({ page: 'history' })}>
                <i className="bi bi-clock-history me-1"></i>
                История
              </button>
              <button className="btn btn-success" onClick={() => setCurrentPage({ page: 'progress' })}>
                <i className="bi bi-graph-up me-1"></i>
                Прогресс
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#e3f2fd' }}>
              <div className="card-body">
                <div className="d-flex align-items-center gap-2 text-primary mb-2">
                  <i className="bi bi-calendar3 fs-5"></i>
                  <small className="text-uppercase fw-semibold">Всего тренировок</small>
                </div>
                <h2 className="mb-0">{stats.totalWorkouts}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#ffebee' }}>
              <div className="card-body">
                <div className="d-flex align-items-center gap-2 text-danger mb-2">
                  <i className="bi bi-fire fs-5"></i>
                  <small className="text-uppercase fw-semibold">Сожжено калорий</small>
                </div>
                <h2 className="mb-0">{stats.totalCalories}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#e8f5e9' }}>
              <div className="card-body">
                <div className="d-flex align-items-center gap-2 text-success mb-2">
                  <i className="bi bi-clock fs-5"></i>
                  <small className="text-uppercase fw-semibold">Минут тренировок</small>
                </div>
                <h2 className="mb-0">{stats.totalMinutes}</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Мои тренировки</h5>
              <button 
                className="btn btn-warning" 
                onClick={() => setShowModal(true)}
                disabled={loading}
              >
                <i className="bi bi-plus-lg me-1"></i>
                Создать тренировку
              </button>
            </div>

            {loading && (
              <div className="text-center py-4">
                <div className="spinner-border text-warning" role="status">
                  <span className="visually-hidden">Загрузка...</span>
                </div>
              </div>
            )}

            {!loading && workouts.length === 0 && (
              <div className="text-center py-5 text-muted">
                <p>Тренировок пока нет</p>
                <button className="btn btn-warning" onClick={() => setShowModal(true)}>
                  Создать первую тренировку
                </button>
              </div>
            )}

            {!loading && workouts.length > 0 && (
              <div className="row g-3">
                {workouts.map(workout => (
                  <div key={workout.id} className="col-12">
                    <div className="card border-0" style={{ backgroundColor: '#fff3e0' }}>
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <h5 className="mb-2">{workout.name}</h5>
                            <p className="text-muted small mb-2">{workout.exerciseCount} упражнений</p>
                            <div className="d-flex gap-3 small">
                              <span><i className="bi bi-clock"></i> {Math.floor(workout.totalDuration / 60)} мин</span>
                              <span><i className="bi bi-fire"></i> {workout.totalCalories} ккал</span>
                            </div>
                          </div>
                          <button 
                            className="btn btn-link text-danger p-0"
                            onClick={() => deleteWorkout(workout.id)}
                            disabled={loading}
                          >
                            <i className="bi bi-trash fs-5"></i>
                          </button>
                        </div>
                        <button 
                          className="btn btn-warning w-100 mt-3"
                          onClick={() => startWorkout(workout)}
                        >
                          <i className="bi bi-play-fill me-1"></i>
                          Начать тренировку
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Создать тренировку</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Название тренировки</label>
                  <input
                    type="text"
                    className="form-control"
                    value={workoutName}
                    onChange={(e) => setWorkoutName(e.target.value)}
                    placeholder="Утро"
                  />
                </div>

                <hr />

                <h6 className="mb-3">Добавить упражнение</h6>
                
                <div className="mb-3">
                  <label className="form-label">Название</label>
                  <input
                    type="text"
                    className="form-control"
                    value={currentExercise.name}
                    onChange={(e) => setCurrentExercise({...currentExercise, name: e.target.value})}
                    placeholder="Отжимания"
                  />
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label">Длительность (сек)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={currentExercise.duration}
                      onChange={(e) => setCurrentExercise({...currentExercise, duration: parseInt(e.target.value) || 0})}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Калории</label>
                    <input
                      type="number"
                      className="form-control"
                      value={currentExercise.calories}
                      onChange={(e) => setCurrentExercise({...currentExercise, calories: parseInt(e.target.value) || 0})}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Отдых (сек)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={currentExercise.rest}
                      onChange={(e) => setCurrentExercise({...currentExercise, rest: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>

                <button className="btn btn-primary w-100 mb-3" onClick={addExercise}>
                  <i className="bi bi-plus-lg me-1"></i>
                  Добавить упражнение
                </button>

                {exercises.length > 0 && (
                  <>
                    <h6 className="mb-2">Упражнения ({exercises.length})</h6>
                    <div className="list-group">
                      {exercises.map(ex => (
                        <div key={ex.id} className="list-group-item d-flex justify-content-between align-items-center">
                          <div>
                            <strong>{ex.name}</strong>
                            <div className="small text-muted">
                              {ex.duration}с • {ex.calories} ккал • отдых {ex.rest}с
                            </div>
                          </div>
                          <button 
                            className="btn btn-sm btn-link text-danger"
                            onClick={() => removeExercise(ex.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button 
                  className="btn btn-warning w-100"
                  onClick={saveWorkout}
                  disabled={!workoutName || exercises.length === 0 || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Сохранение...
                    </>
                  ) : (
                    <>💾 Сохранить тренировку</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}