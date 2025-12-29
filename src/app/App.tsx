import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { Toaster } from './components/ui/sonner';
import { TaskProvider } from './context/TaskContext';
import { Layout } from './components/Layout';
import { Dashboard } from './screens/Dashboard';
import { CreateTask } from './screens/CreateTask';
import { ViewTasks } from './screens/ViewTasks';
import { TaskDetails } from './screens/TaskDetails';
import { EditTask } from './screens/EditTask';
import { DeleteConfirmation } from './screens/DeleteConfirmation';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <TaskProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<ViewTasks />} />
              <Route path="/create" element={<CreateTask />} />
              <Route path="/tasks/:id" element={<TaskDetails />} />
              <Route path="/tasks/:id/edit" element={<EditTask />} />
              <Route path="/tasks/:id/delete" element={<DeleteConfirmation />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
        <Toaster position="top-right" richColors />
      </TaskProvider>
    </ThemeProvider>
  );
}
