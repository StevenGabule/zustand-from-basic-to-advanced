import { Card, Checkbox, Input } from 'antd';
import { useTodoStore } from './model/todoStore';
import React from 'react';

export default function AppTodos() {
	const [todo, setTodo] = React.useState('')
	const { addTodo, changeIsComplete, todos } = useTodoStore();

	return (
		<div className="wrapper">
			<Input style={{ width: 300 }} onChange={e => setTodo(e.target.value)} value={todo} onKeyDown={e => {
				if (e.key === 'Enter') {
					addTodo(todo);
					setTodo('')
				}
			}} />
			{todos.map((todo, idx) => (
				<Card key={idx}>
					<Checkbox checked={todo.isComplete} onChange={() => changeIsComplete(idx)} />
					<span>{todo.title}</span>
				</Card>
			))}
		</div>
	)
}