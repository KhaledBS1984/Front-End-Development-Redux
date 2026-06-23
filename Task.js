// src/components/Task.js
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTaskStatus, editTask } from '../store/todoSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.description);

  const handleSave = () => {
    dispatch(editTask({ id: task.id, newDescription: newText }));
    setIsEditing(false);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
      {/* Checkbox to change status */}
      <input 
        type="checkbox" 
        checked={task.isDone} 
        onChange={() => dispatch(toggleTaskStatus(task.id))} 
      />

      {/* Conditional rendering for Edit Mode */}
      {isEditing ? (
        <>
          <input 
            type="text" 
            value={newText} 
            onChange={(e) => setNewText(e.target.value)} 
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
};

export default Task;