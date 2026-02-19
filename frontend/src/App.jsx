import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TaskDashboard from '@pages/TaskDashboard';
import About from '@pages/About';

export default function App() {
  return (
    <Routes>
      <Route path="/taskdashboard" element={<TaskDashboard />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}