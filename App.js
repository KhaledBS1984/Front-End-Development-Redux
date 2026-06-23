// src/App.js
import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', textAlign: 'center' }}>
      <h1>Redux ToDo Application</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;