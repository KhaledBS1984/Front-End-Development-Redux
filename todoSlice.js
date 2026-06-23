// src/store/todoSlice.js
import { createSlice } from '@reduxjs/createSlice';

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    tasks: [
      { id: 1, description: 'Learn Redux Toolkit', isDone: false },
      { id: 2, description: 'Build a Todo App', isDone: true },
    ],
    filter: 'all', // can be 'all', 'done', or 'notDone'
  },
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(), // Simple unique ID
        description: action.payload,
        isDone: false,
      };
      state.tasks.push(newTask);
    },
    toggleTaskStatus: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    editTask: (state, action) => {
      const { id, newDescription } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        task.description = newDescription;
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTaskStatus, editTask, setFilter } = todoSlice.actions;
export default todoSlice.reducer;