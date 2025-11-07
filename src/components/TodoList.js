import React, { useState, useEffect } from 'react';
import { useTodo } from '../context/TodoContext';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import SearchBar from './SearchBar';

const TodoList = () => {
  const { todos, loading, error, fetchTodos, clearError } = useTodo();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAlphabetical, setSortAlphabetical] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Фильтрация и сортировка
  const filteredAndSortedTodos = todos
    .filter(todo =>
      todo.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortAlphabetical) {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner">⏳</div>
        Загрузка задач...
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      <div className="controls">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        <button
          className={`sort-btn ${sortAlphabetical ? 'active' : ''}`}
          onClick={() => setSortAlphabetical(!sortAlphabetical)}
        >
          {sortAlphabetical ? '✓ А-Я' : 'А-Я'}
        </button>
      </div>

      <TodoForm />

      {error && (
        <div className="error">
          {error}
          <button onClick={clearError} className="error-close">
            ×
          </button>
        </div>
      )}

      <div className="todo-stats">
        Всего задач: {todos.length} | Показано: {filteredAndSortedTodos.length}
      </div>

      <div className="todo-list">
        {filteredAndSortedTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
          />
        ))}

        {filteredAndSortedTodos.length === 0 && !loading && (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>
              {searchTerm ? 'Задачи не найдены' : 'Задач пока нет'}
            </h3>
            <p>
              {searchTerm
                ? 'Попробуйте изменить поисковый запрос'
                : 'Добавьте первую задачу!'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
