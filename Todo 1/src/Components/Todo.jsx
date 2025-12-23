import React, { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      setTasks([...tasks, { id: Date.now(), title, description, completed: false }]);
      setTitle('');
      setDescription('');
    }
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app-bg">
      <section>
        <div className="left">
          <form onSubmit={addTask}>
            <h1>Create <span>Todo</span></h1>
            <div className="field">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <button type="submit">ADD</button>
          </form>
        </div>
        <div className="right">
          <h1> <span>Tasks</span></h1>
          {tasks.map(task => (
            <div key={task.id} className={`task ${task.completed ? 'completed' : ''}`}>
              <h2>{task.title}</h2>
              <h5>{task.description}</h5>
              <div>
                <button onClick={() => toggleComplete(task.id)}>
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;