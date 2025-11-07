import React, { useState, useEffect, useCallback } from 'react';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import SearchBar from './SearchBar';

const API_URL = 'http://localhost:3001/todos';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAlphabetical, setSortAlphabetical] = useState(false);

  const fetchTodos = useCallback(async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Ошибка загрузки задач');
      const data = await response.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (title) => {
    try {
      const newTodo = {
        title,
        completed: false,
        createdAt: new Date().toISOString()
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTodo),
      });

      if (!response.ok) throw new Error('Ошибка добавления задачи');
      const createdTodo = await response.json();
      setTodos(prev => [...prev, createdTodo]);
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredAndSortedTodos = todos
    .filter(todo => todo.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => sortAlphabetical ? a.title.localeCompare(b.title) : new Date(b.createdAt) - new Date(a.createdAt));

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="todo-list-container">
      <div className="controls">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <button
          className={`sort-btn ${sortAlphabetical ? 'active' : ''}`}
          onClick={() => setSortAlphabetical(!sortAlphabetical)}
        >
          {sortAlphabetical ? '✓ А-Я' : 'А-Я'}
        </button>
      </div>

      <TodoForm onAdd={addTodo} />

      {error && (
        <div className="error">
          {error}
          <button onClick={() => setError(null)} className="error-close">×</button>
        </div>
      )}

      <div className="todo-stats">
        Всего задач: {todos.length} | Показано: {filteredAndSortedTodos.length}
      </div>

      <div className="todo-list">
        {filteredAndSortedTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
        {filteredAndSortedTodos.length === 0 && (
          <div className="empty-state">
            {searchTerm ? 'Задачи не найдены' : 'Задач пока нет'}
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
