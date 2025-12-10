import { useState, useEffect } from 'react';

const LocalStorageCounter = () => {
  const [count, setCount] = useState<number>(0);

  // Load count from localStorage on component mount
  useEffect(() => {
    const savedCount = localStorage.getItem('test');
    if (savedCount) {
      setCount(parseInt(savedCount, 10));
    }
  }, []);

  const increment = () => {
    setCount(prev => prev + 1);
    localStorage.setItem('test', count.toString());
};

const decrement = () => {
    setCount(prev => prev - 1);
    localStorage.setItem('test', count.toString());
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>LocalStorage Counter</h2>
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>
        Count: {count}
      </div>
      <h1 className="font-bold text-red-500">
        Tailwind v4 Working!
      </h1>

      <div style={{ gap: '10px', display: 'flex', justifyContent: 'center' }}>
        <button onClick={decrement} style={{ padding: '10px 20px' }}>
          -
        </button>
        <button onClick={reset} style={{ padding: '10px 20px' }}>
          Reset
        </button>
        <button onClick={increment} style={{ padding: '10px 20px' }}>
          +
        </button>
      </div>
      <p style={{ marginTop: '20px', color: '#666' }}>
        Refresh the page to see the counter persist!
      </p>
    </div>
  );
};

export default LocalStorageCounter;