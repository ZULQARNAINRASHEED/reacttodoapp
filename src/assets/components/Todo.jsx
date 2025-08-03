import React, { useEffect, useState } from 'react';
import './Todo.css';

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const HandleAddTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, { text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleToggleComplete = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  const handleDeleteTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

 
  const clearAll = () => {
    setTodos([]);
  };

  
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos')) || [];
    setTodos(storedTodos);
  }, []);

  
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <>
      <h1 className="text-center">REACT TODO APP</h1>
      <div className="Todo-container">
        <div className="input-container">
          <input
            type="text"
            placeholder="Enter your todos here....."
            className="input-field"
            value={inputValue}
            onChange={handleInputChange}
          />
          <button type="submit" className="submit-btn" onClick={HandleAddTodo}>
            ADD +
          </button>
        </div>

        <div className="list-container">
          {todos.length === 0 ? (
            <h2>Right now you don’t have any todos..</h2>
          ) : (
            <ul>
              {todos.map((todo, index) => (
                <li key={index}>
                  <div className="checkbox-field">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggleComplete(index)}
                    />
                    <span
                      style={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                      }}
                    >
                      {todo.text}
                    </span>
                  </div>
                  <div className="delete-btn">
                    <button onClick={() => handleDeleteTodo(index)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="clear-btn">
          <button className="clear-all-btn" onClick={clearAll}>
            Clear All
          </button>
        </div>
      </div>
    </>
  );
};

export default Todo;
