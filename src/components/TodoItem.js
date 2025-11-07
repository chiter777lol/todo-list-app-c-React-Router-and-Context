import React from 'react';
import { useNavigate } from 'react-router-dom';

const TodoItem = ({ todo }) => {
  const navigate = useNavigate();

  const truncateText = (text, maxLength = 50) =>
    text.length <= maxLength ? text : text.substring(0, maxLength) + '...';

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}
         onClick={() => navigate(`/task/${todo.id}`)}>
      <div className='todo-checkbox'>
        <input type='checkbox' checked={todo.completed || false} readOnly />
      </div>
      <div className='todo-content'>
        <span className='todo-title' title={todo.title}>
          {truncateText(todo.title)}
        </span>
      </div>
      <div className={`todo-status ${todo.completed ? 'completed' : 'pending'}`}>
        {todo.completed ? '✓ Выполнено' : '○ В процессе'}
      </div>
    </div>
  );
};

export default TodoItem;
