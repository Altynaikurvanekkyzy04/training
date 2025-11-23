import React from 'react';

export default function ProgressPage({ setCurrentPage, stats }) {
  return (
    <div className="min-vh-100" style={{ backgroundColor: '#e8f5e9' }}>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="bi bi-graph-up me-2"></i>
            Прогресс
          </h2>
          <button className="btn btn-secondary" onClick={() => setCurrentPage({ page: 'home' })}>
            Назад
          </button>
        </div>

        <div className="row g-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#f3e5f5' }}>
              <div className="card-body">
                <h5 className="mb-4">Общая статистика</h5>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Всего тренировок:</span>
                    <strong>{stats.totalWorkouts}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Калорий сожжено:</span>
                    <strong>{stats.totalCalories}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Минут занятий:</span>
                    <strong>{stats.totalMinutes}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#e1f5fe' }}>
              <div className="card-body">
                <h5 className="mb-4">За последние 7 дней</h5>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Тренировок:</span>
                    <strong>{stats.weekWorkouts}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Калорий:</span>
                    <strong>{stats.weekCalories}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Среднее/день:</span>
                    <strong>{stats.avgPerDay}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#fff3e0' }}>
              <div className="card-body">
                <h5 className="mb-4">🎯 Цели</h5>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Недельная цель: 5 тренировок</span>
                    <strong>{stats.weekWorkouts}/5</strong>
                  </div>
                  <div className="progress mb-3" style={{ height: '12px' }}>
                    <div 
                      className="progress-bar bg-warning"
                      style={{ width: `${Math.min((stats.weekWorkouts / 5) * 100, 100)}%` }}
                    ></div>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span>Калорий за неделю: 2000 ккал</span>
                    <strong>{stats.weekCalories}/2000</strong>
                  </div>
                  <div className="progress" style={{ height: '12px' }}>
                    <div 
                      className="progress-bar bg-warning"
                      style={{ width: `${Math.min((stats.weekCalories / 2000) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}