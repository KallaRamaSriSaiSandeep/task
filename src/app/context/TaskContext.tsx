import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task, TaskFormData } from '../types/task';

interface TaskContextType {
  tasks: Task[];
  addTask: (task: TaskFormData) => void;
  updateTask: (id: string, task: TaskFormData) => void;
  deleteTask: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};

// Initial demo tasks for better first impression
const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Complete Project Proposal',
    description: 'Finalize and submit the Q1 project proposal including budget estimates, timeline, and resource allocation.',
    priority: 'high',
    status: 'in-progress',
    dueDate: '2025-01-15',
    createdAt: '2024-12-20T10:00:00.000Z',
    tags: ['business', 'proposal', 'deadline'],
  },
  {
    id: '2',
    title: 'Review Code Changes',
    description: 'Review and approve pull requests from the development team for the new feature implementation.',
    priority: 'medium',
    status: 'pending',
    dueDate: '2025-01-10',
    createdAt: '2024-12-21T14:30:00.000Z',
    tags: ['development', 'review'],
  },
  {
    id: '3',
    title: 'Update Documentation',
    description: 'Update API documentation with new endpoints and authentication methods.',
    priority: 'low',
    status: 'completed',
    dueDate: '2024-12-28',
    createdAt: '2024-12-18T09:00:00.000Z',
    tags: ['documentation', 'api'],
  },
  {
    id: '4',
    title: 'Security Audit',
    description: 'Conduct comprehensive security audit of the application infrastructure and implement recommended fixes.',
    priority: 'urgent',
    status: 'pending',
    dueDate: '2025-01-05',
    createdAt: '2024-12-22T16:00:00.000Z',
    tags: ['security', 'audit', 'critical'],
  },
  {
    id: '5',
    title: 'Team Meeting Preparation',
    description: 'Prepare presentation slides and agenda for the upcoming quarterly team meeting.',
    priority: 'medium',
    status: 'in-progress',
    dueDate: '2025-01-08',
    createdAt: '2024-12-23T11:00:00.000Z',
    tags: ['meeting', 'presentation'],
  },
];

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      return JSON.parse(saved);
    }
    // Set initial demo tasks on first load
    localStorage.setItem('tasks', JSON.stringify(initialTasks));
    return initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData: TaskFormData) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, taskData: TaskFormData) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...taskData } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getTaskById = (id: string) => {
    return tasks.find(task => task.id === id);
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, getTaskById }}>
      {children}
    </TaskContext.Provider>
  );
};