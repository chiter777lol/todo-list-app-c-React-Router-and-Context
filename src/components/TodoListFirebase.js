import React, { useState, useEffect } from 'react';
import { ref, onValue, push, update, remove } from 'firebase/database';
import { db } from '../firebase/config';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import SearchBar from './SearchBar';

const TodoListFirebase = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAlphabetical, setSortAlphabetical] = useState(false);


  useEffect(() => {
    const todosRef = ref(db, 'todos');

    const unsubscribe = onValue(todosRef, (snapshot) => {
      const data = snapshot.val();
      console.log('Data from Firebase:', data);

      if (data) {

        const todosArray = Object.entries(data).map(([id, value]) => ({
          id,
          ...value
        }));
        setTodos(todosArray);
      } else {
        setTodos([]);
      }
      setLoading(false);
    }, (error) => {
      console.error('Firebase error:', error);
      setError(error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addTodo = async (title) => {
    try {
      const newTodo = {
        title,
        completed: false,
        createdAt: new Date().toISOString()
      };

      await push(ref(db, 'todos'), newTodo);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      await update(ref(db, `todos/${id}`), updates);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await remove(ref(db, `todos/${id}`));
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      await updateTodo(id, { completed: !todo.completed });
    }
  };

  const editTodo = async (id, newTitle) => {
    await updateTodo(id, { title: newTitle });
  };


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
    return <div className="loading">Загрузка из Firebase...</div>;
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
          {sortAlphabetical ? '✓ Сортировка А-Я' : 'Сортировка А-Я'}
        </button>
      </div>

      <TodoForm onAdd={addTodo} />

      {error && (
        <div className="error">
          Ошибка Firebase: {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      <div className="todo-list">
        {filteredAndSortedTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={deleteTodo}
          />
        ))}
        {filteredAndSortedTodos.length === 0 && !loading && (
          <div className="empty-state">
            {searchTerm ? 'Задачи не найдены.' : 'Задач пока нет. Добавьте первую!'}
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoListFirebase;
