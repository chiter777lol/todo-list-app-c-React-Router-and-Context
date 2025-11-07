import React from 'react';
import { TodoProvider } from './context/TodoContext';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <TodoProvider>
      <div className="App">
        <div className="container">
          <h1>📝 Список дел</h1>
          <TodoList />
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
