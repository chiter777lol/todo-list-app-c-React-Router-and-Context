import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Страница не найдена</h2>
        <p>Запрашиваемая страница не существует.</p>
        <button onClick={() => navigate('/')} className="home-btn">
          Вернуться на главную
        </button>
      </div>
    </div>
  );
};

export default NotFound;
