import React from 'react';

export default function HistoryPage({ setCurrentPage, stats }) {
  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f3e5f5' }}>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="bi bi-clock-history me-2"></i>
            История тренировок
          </h2>
          <button className="btn btn-secondary" onClick={() => setCurrentPage({ page: 'home' })}>
            Назад
          </button>
        </div>

        <div className="row g-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <i className="bi bi-calendar-check display-1 text-muted mb-3"></i>
                <h5 className="mb-3">История тренировок</h5>
                <p className="text-muted mb-4">
                  Здесь будет отображаться история всех выполненных тренировок с датами и результатами.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#e8f5e9' }}>
              <div className="card-body">
                <h5 className="mb-3">
                  <i className="bi bi-trophy me-2"></i>
                  Ваши достижения
                </h5>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="text-center p-3 bg-white rounded">
                      <div className="display-4 mb-2">🔥</div>
                      <div className="fw-bold">{stats.totalWorkouts}</div>
                      <small className="text-muted">Тренировок завершено</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center p-3 bg-white rounded">
                      <div className="display-4 mb-2">💪</div>
                      <div className="fw-bold">{stats.totalCalories}</div>
                      <small className="text-muted">Калорий сожжено</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center p-3 bg-white rounded">
                      <div className="display-4 mb-2">⏱️</div>
                      <div className="fw-bold">{stats.totalMinutes} мин</div>
                      <small className="text-muted">Время занятий</small>
                    </div>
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