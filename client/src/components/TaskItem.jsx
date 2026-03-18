import React, { useState } from 'react';
import api from '../api/axios';
import { Trash2, CheckCircle, Edit2, X, Check } from 'lucide-react';

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted }) => {
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);

    const handleToggle = async () => {
        if (loading || isEditing) return;
        setLoading(true);
        try {
            const res = await api.put(`/tasks/${task.id}`, { completed: !task.completed });
            onTaskUpdated(res.data);
        } catch (err) {
            console.error('Failed to toggle task', err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        if (!editTitle.trim() || editTitle === task.title) {
            setIsEditing(false);
            return;
        }
        setLoading(true);
        try {
            const res = await api.put(`/tasks/${task.id}`, { title: editTitle });
            onTaskUpdated(res.data);
            setIsEditing(false);
        } catch (err) {
            console.error('Failed to update task', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (e) => {
        e.stopPropagation();
        if (loading) return;
        setLoading(true);
        try {
            await api.delete(`/tasks/${task.id}`);
            onTaskDeleted(task.id);
        } catch (err) {
            console.error('Failed to delete task', err);
            setLoading(false);
        }
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''} animate-fade-in`}>
            <div className="task-content">
                <div className="checkbox-wrapper" onClick={handleToggle}>
                    {task.completed && <CheckCircle size={18} />}
                </div>
                {isEditing ? (
                    <input 
                        className="input-field edit-input"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        autoFocus
                    />
                ) : (
                    <span className="task-title" onClick={handleToggle}>{task.title}</span>
                )}
                {task.priority !== 'medium' && (
                    <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
                )}
            </div>
            <div className="task-actions">
                {isEditing ? (
                    <>
                        <button className="btn btn-icon btn-success" onClick={handleUpdate} disabled={loading}>
                            <Check size={18} />
                        </button>
                        <button className="btn btn-icon" onClick={() => setIsEditing(false)} disabled={loading}>
                            <X size={18} />
                        </button>
                    </>
                ) : (
                    <>
                        <button className="btn btn-icon" onClick={() => setIsEditing(true)} disabled={loading} title="Edit Task">
                            <Edit2 size={18} />
                        </button>
                        <button className="btn btn-icon btn-danger" onClick={handleDelete} disabled={loading} title="Delete Task">
                            <Trash2 size={18} />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default TaskItem;
