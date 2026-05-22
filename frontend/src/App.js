import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [desc, setDesc] = useState('');
    const [urgency, setUrgency] = useState('Normal');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_URL = 'http://localhost:5000/items';

    // Fetch and display all items from the API
    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await fetch(API_URL);
            if (!res.ok) throw new Error('Failed to synchronize data from the backend');
            const data = await res.json();
            setTasks(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Form submission handler (Calls the POST route)
    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!desc.trim()) return;
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description: desc, urgency })
            });
            if (response.ok) {
                setDesc('');
                fetchTasks(); // Refresh list after adding
            }
        } catch (err) {
            setError('Failed to add a new task item');
        }
    };

    // Button trigger handler (Calls the DELETE route)
    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (response.ok) fetchTasks(); // Refresh list after deleting
        } catch (err) {
            setError('Failed to delete task item');
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
            <h2>MERN Task Tracker</h2>
            
            {/* Form component */}
            <form onSubmit={handleAddTask} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                <input 
                    type="text" 
                    value={desc} 
                    onChange={e => setDesc(e.target.value)} 
                    placeholder="Enter a new task..." 
                    style={{ flex: 1, padding: '8px' }}
                />
                <select value={urgency} onChange={e => setUrgency(e.target.value)} style={{ padding: '8px' }}>
                    <option>Normal</option>
                    <option>Urgent</option>
                </select>
                <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Add Task
                </button>
            </form>

            {/* Error state visualization */}
            {error && <div style={{ color: 'red', backgroundColor: '#fee2e2', padding: '10px', marginBottom: '10px', borderRadius: '4px' }}>{error}</div>}
            
            {/* Loading state visualization */}
            {loading ? (
                <p>Loading database items...</p>
            ) : (
                <div>
                    {/* List view iteration rendering */}
                    {tasks.length === 0 ? <p>No tasks remaining.</p> : tasks.map(item => (
                        <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f3f4f6', padding: '10px', marginBottom: '8px', borderRadius: '4px' }}>
                            <span><strong>[{item.urgency}]</strong> {item.description}</span>
                            <button onClick={() => handleDelete(item._id)} style={{ padding: '4px 8px', cursor: 'pointer', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px' }}>
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default App;