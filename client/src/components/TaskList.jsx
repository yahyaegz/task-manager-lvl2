import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import TaskItem from './TaskItem';
import { AuthContext } from '../contexts/AuthContext';
import { LogOut, Plus } from 'lucide-react';

const TaskList = () => {
    const { user, logout } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch tasks');
            setLoading(false);
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        setSubmitting(true);
        setError('');
        try {
            const res = await api.post('/tasks', { 
                title: newTaskTitle,
                priority: priority,
                dueDate: dueDate
            });
            setTasks([res.data, ...tasks]);
            setNewTaskTitle('');
            setPriority('medium');
            setDueDate('');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to add task');
        } finally {
            setSubmitting(false);
        }
    };

    const onTaskUpdated = (updatedTask) => {
        setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    };

    const onTaskDeleted = (taskId) => {
        setTasks(tasks.filter(t => t.id !== taskId));
    };

    if (loading) {
        return <div className="app-container"><div className="glass-card" style={{textAlign: 'center'}}>Loading tasks...</div></div>;
    }

    return (
        <div className="app-container animate-fade-in">
            <div className="app-header">
                <div>
                    <h1 className="app-title">TaskFlow</h1>
                    <p style={{color: 'var(--text-muted)'}}>Manage your daily goals efficiently</p>
                </div>
                <div className="user-info">
                    <span className={`role-badge ${user.role}`}>{user.role}</span>
                    <span>Welcome, <strong>{user.username}</strong></span>
                    <button className="btn btn-danger" onClick={logout} title="Logout">
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </div>

            <div className="glass-card">
                {error && <div className="error-message">{error}</div>}
                
                <form className="task-form" onSubmit={handleAddTask}>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="What needs to be done?"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        disabled={submitting}
                    />
                    <div className="task-form-options">
                        <select 
                            className="input-field" 
                            value={priority} 
                            onChange={(e) => setPriority(e.target.value)}
                            disabled={submitting}
                        >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>
                        <input 
                            type="date" 
                            className="input-field" 
                            value={dueDate} 
                            onChange={(e) => setDueDate(e.target.value)}
                            disabled={submitting}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={submitting || !newTaskTitle.trim()}>
                        <Plus size={18} /> Add Task
                    </button>
                </form>

                <div className="task-list">
                    {tasks.length === 0 ? (
                        <div style={{textAlign: 'center', padding: '2rem', color: 'var(--text-muted)'}}>
                            No tasks yet. Start by adding one above!
                        </div>
                    ) : (
                        tasks.map(task => (
                            <TaskItem 
                                key={task.id} 
                                task={task} 
                                onTaskUpdated={onTaskUpdated}
                                onTaskDeleted={onTaskDeleted}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskList;
