import React, { useState, useEffect, useRef } from 'react';
import './App.css';

interface Counter {
  _id: string;
  id: string;
  value: number;
  incrementRate: number;
}

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [counters, setCounters] = useState<Counter[]>([]);
  const [loading, setLoading] = useState(false);
  const [counterCount, setCounterCount] = useState(100);

  // Ref to store intervals for each counter
  const intervalsRef = useRef<{ id: string; interval: NodeJS.Timeout }[]>([]);

  // Fetch all counters
  const fetchCounters = async () => {
    try {
      const response = await fetch(`${API_BASE}/counters`);
      const data = await response.json();
      setCounters(data);
    } catch (error) {
      console.error('Error fetching counters:', error);
    }
  };

  // Create counters
  const createCounters = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/counters`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: counterCount }),
      });
      const data = await response.json();
      setCounters(data);
    } catch (error) {
      console.error('Error creating counters:', error);
    } finally {
      setLoading(false);
    }
  };

  // Delete all counters
  const deleteCounters = async () => {
    try {
      await fetch(`${API_BASE}/counters`, { method: 'DELETE' });
      setCounters([]);

      // Clear all intervals
      intervalsRef.current.forEach(i => clearInterval(i.interval));
      intervalsRef.current = [];
    } catch (error) {
      console.error('Error deleting counters:', error);
    }
  };

  // Auto-increment counters with independent intervals
  useEffect(() => {
    // Track existing intervals
    const existingIds = new Set(intervalsRef.current.map(i => i.id));

    counters.forEach(counter => {
      if (!existingIds.has(counter.id)) {
        const interval = setInterval(() => {
          // Update local counter value
          setCounters(prevCounters =>
            prevCounters.map(c =>
              c.id === counter.id ? { ...c, value: c.value + 1 } : c
            )
          );

          // Increment on server
          fetch(`${API_BASE}/counters/${counter.id}`, { method: 'PUT' }).catch(console.error);
        }, counter.incrementRate);

        intervalsRef.current.push({ id: counter.id, interval });
      }
    });

    // Cleanup removed counters
    return () => {
      intervalsRef.current = intervalsRef.current.filter(i => {
        const stillExists = counters.find(c => c.id === i.id);
        if (!stillExists) clearInterval(i.interval);
        return !!stillExists;
      });
    };
  }, [counters]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>MERN Stack Counter App</h1>
        <p>Auto-incrementing counters to test performance</p>
        
        <div className="controls">
          <div className="input-group">
            <label htmlFor="counterCount">Number of counters:</label>
            <input
              id="counterCount"
              type="number"
              value={counterCount}
              onChange={(e) => setCounterCount(parseInt(e.target.value) || 100)}
              min="1"
              max="1000"
            />
          </div>
          
          <div className="button-group">
            <button onClick={createCounters} disabled={loading}>
              {loading ? 'Creating...' : 'Create Counters'}
            </button>
            <button onClick={deleteCounters} disabled={loading}>
              Delete All
            </button>
            <button onClick={fetchCounters} disabled={loading}>
              Sync with Server
            </button>
          </div>
        </div>

        <div className="stats">
          <p>Active Counters: {counters.length}</p>
          <p>Total Value: {counters.reduce((sum, counter) => sum + counter.value, 0)}</p>
        </div>

        <div className="counters-grid">
          {counters.map(counter => (
            <div key={counter.id} className="counter-item">
              <div className="counter-id">{counter.id}</div>
              <div className="counter-value">{counter.value}</div>
              <div className="counter-rate">
                Rate: {Math.round(counter.incrementRate)}ms
              </div>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
