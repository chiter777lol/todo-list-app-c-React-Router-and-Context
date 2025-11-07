import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';

const TodoForm = () => {
  const [title, setTitle] = useState('');
  const { addTodo } = useTodo();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim()) {
      try {
        await addTodo(title.trim());
        setTitle('');
      } catch (err) {
        // Ошибка уже обработана в Context
      }
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Добавить новую задачу..."
        className="todo-input"
      />
      <button type="submit" className="add-btn">
        Добавить
      </button>
    </form>
  );
};

export default TodoForm;
