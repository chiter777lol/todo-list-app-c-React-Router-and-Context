import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:3001/todos';

const TaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      if (!response.ok) {
        throw new Error('Задача не найдена');
      }
      const taskData = await response.json();
      setTask(taskData);
      setEditTitle(taskData.title);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (updates) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Ошибка при обновлении задачи');
      }

      const updatedTask = await response.json();
      setTask(updatedTask);
      return updatedTask;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const handleToggleComplete = async () => {
    try {
      await updateTask({ completed: !task.completed });
    } catch (err) {
      // Ошибка уже установлена в updateTask
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!editTitle.trim()) {
      setError('Заголовок не может быть пустым');
      return;
    }

    try {
      await updateTask({ title: editTitle.trim() });
      setIsEditing(false);
      setError(null);
    } catch (err) {
      // Ошибка уже установлена в updateTask
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setIsEditing(false);
    setError(null);
  };

  const handleDelete = async () => {
    if (window.confirm('Вы уверены, что хотите удалить эту задачу?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Ошибка при удалении задачи');
        }

        navigate('/');
      } catch (err) {
        setError(err.message);
      }
    }
  };

  if (loading) {
    return (
      <div className="task-page">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <div className="loading">Загрузка задачи...</div>
      </div>
    );
  }

  if (error && !task) {
    return (
      <div className="task-page">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="task-page">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <div className="error">Задача не найдена</div>
      </div>
    );
  }

  return (
    <div className="task-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="task-header">
        <h2>Задача #{id}</h2>
        <div className="task-actions">
          <button
            className={`status-btn ${task.completed ? 'completed' : ''}`}
            onClick={handleToggleComplete}
          >
            {task.completed ? '✓ Выполнено' : '○ В процессе'}
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          {error}
          <button onClick={() => setError(null)} className="error-close">
            ×
          </button>
        </div>
      )}

      <div className="task-content">
        {isEditing ? (
          <div className="edit-section">
            <textarea
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="edit-textarea"
              rows="4"
              placeholder="Введите текст задачи..."
            />
            <div className="edit-actions">
              <button className="save-btn" onClick={handleSave}>
                💾 Сохранить
              </button>
              <button className="cancel-btn" onClick={handleCancel}>
                ❌ Отмена
              </button>
            </div>
          </div>
        ) : (
          <div className="task-text">
            <p>{task.title}</p>
            <div className="task-actions-bottom">
              <button className="edit-btn" onClick={handleEdit}>
                ✏️ Редактировать
              </button>
              <button className="delete-btn" onClick={handleDelete}>
                🗑️ Удалить
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="task-meta">
        <div className="meta-item">
          <strong>📅 Создана:</strong>
          <span>{new Date(task.createdAt).toLocaleString('ru-RU')}</span>
        </div>

        <div className="meta-item">
          <strong>📊 Статус:</strong>
          <span className={task.completed ? 'completed' : 'pending'}>
            {task.completed ? 'Выполнена' : 'В процессе'}
          </span>
        </div>

        <div className="meta-item">
          <strong>🆔 ID:</strong>
          <span className="task-id">{task.id}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskPage;
