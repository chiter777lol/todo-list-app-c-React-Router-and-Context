import React from 'react'

const TodoItem = ({ todo }) => {
	return (
		<div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
		<div className='todo-checkbox'>
			<input
			 type='checkbox'
			 checked={todo.completed}
			 readOnly
			/>
		</div>
		<div className='todo-content'>
			<span className='todo-title'>{todo.title}</span>
		</div>
		<div className='todo-status'>
			{todo.completed ? 'completed' : 'o Pending'}
		</div>
		</div>
	)
}
export default TodoItem;
