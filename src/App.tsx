import { useState } from 'react';
import { add } from './stringCalculator';

const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const handleCalculate = () => {
    setResult(add(input));
  };

  return (
    <main style={{ padding: '20px', backgroundColor: '#fff', color: '#222', fontFamily: 'Arial, sans-serif' }}>
      <img
        src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        width={600}
        height={400}
        alt=''
        style={{ display: 'block', marginBottom: '16px' }}
      />

      <h1 style={{ fontSize: '2rem' }}>String Calculator</h1>

      <form
        onSubmit={e => {
          e.preventDefault();
          handleCalculate();
        }}
        aria-labelledby="calculator-title"
      >
        <label htmlFor="numbers-input" style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>
          Enter numbers
        </label>
        <textarea
          id="numbers-input"
          style={{ margin: '10px 0', color: '#222', background: '#f9f9f9', border: '1px solid #ccc', width: '100%', minHeight: '60px', fontSize: '1rem' }}
          placeholder='e.g. 1,2,3 or 1\n2,3'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-required="true"
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#008cba',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem',
            marginTop: '8px',
          }}
          aria-label="Calculate sum"
        >
          Calculate
        </button>
      </form>

      {result !== null && !Number.isNaN(result) && (
        <p style={{ color: 'green', fontWeight: 'bold', marginTop: '16px' }} aria-live="polite">
          Result: {result}
        </p>
      )}
      {result === null || (result === 0 || Number.isNaN(result)) && (
        <div role='alert' aria-live="assertive" style={{ marginTop: '16px' }}>
          <p>Make sure you enter numbers correctly!</p>
        </div>
      )}
    </main>
  );
};

export default App;
