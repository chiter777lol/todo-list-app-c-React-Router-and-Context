import React from 'react';
import { useTodo } from '../context/TodoContext';

const TodoItem = ({ todo }) => {
  const { toggleTodo } = useTodo();

  const handleToggle = () => {
    toggleTodo(todo.id);
  };

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className='todo-checkbox' onClick={handleToggle}>
        <input
          type='checkbox'
          checked={todo.completed || false}
          readOnly
        />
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
