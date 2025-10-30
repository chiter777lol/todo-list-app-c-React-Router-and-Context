import React from 'react';
import TodoListFirebase from './components/TodoListFirebase';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container">
        <h1>Todo List (Firebase)</h1>
        <TodoListFirebase />
      </div>
    </div>
  );
}

export default App;
