// src/components/ListTask.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../store/todoSlice';
import Task from './Task';

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  // Filter tasks logic
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true; // 'all'
  });

  return (
    <div>
      {/* Filter Buttons */}
      <div style={{ marginBottom: '15px' }}>
        <button onClick={() => dispatch(setFilter('all'))} disabled={filter === 'all'}>All</button>
        <button onClick={() => dispatch(setFilter('done'))} disabled={filter === 'done'}>Done</button>
        <button onClick={() => dispatch(setFilter('notDone'))} disabled={filter === 'notDone'}>Not Done</button>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
};

export default ListTask;