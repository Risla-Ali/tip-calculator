import React, { useState } from 'react';

const TipCalculator = () => {
  // State management
  const [bill, setBill] = useState('');
  const [tipPercentage, setTipPercentage] = useState(15);
  const [people, setPeople] = useState(1);

  // Parse values to ensure correct math
  const billAmount = parseFloat(bill) || 0;
  const tipFraction = tipPercentage / 100;

  // Calculations
  const totalTip = billAmount * tipFraction;
  const totalBill = billAmount + totalTip;
  const tipPerPerson = people > 0 ? totalTip / people : 0;
  const totalPerPerson = people > 0 ? totalBill / people : 0;

  // Reset handler
  const handleReset = () => {
    setBill('');
    setTipPercentage(15);
    setPeople(1);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Tip Calculator</h2>
      
      {/* Input Section */}
      <div style={styles.inputGroup}>
        <label style={styles.label}>Bill Amount ($)</label>
        <input
          type="number"
          placeholder="0.00"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          style={styles.input}
          min="0"
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Tip Percentage ({tipPercentage}%)</label>
        <input
          type="range"
          min="0"
          max="50"
          value={tipPercentage}
          onChange={(e) => setTipPercentage(Number(e.target.value))}
          style={styles.slider}
        />
        <div style={styles.tipPresets}>
          {[10, 15, 18, 20].map((preset) => (
            <button
              key={preset}
              onClick={() => setTipPercentage(preset)}
              style={{
                ...styles.presetButton,
                backgroundColor: tipPercentage === preset ? '#007bff' : '#f0f0f0',
                color: tipPercentage === preset ? '#fff' : '#000',
              }}
            >
              {preset}%
            </button>
          ))}
        </div>
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Number of People</label>
        <input
          type="number"
          min="1"
          value={people}
          onChange={(e) => setPeople(Math.max(1, Number(e.target.value)))}
          style={styles.input}
        />
      </div>

      <hr style={styles.divider} />

      {/* Results Section */}
      <div style={styles.resultsContainer}>
        <div style={styles.resultRow}>
          <span>Tip per person:</span>
          <strong style={styles.resultValue}>${tipPerPerson.toFixed(2)}</strong>
        </div>
        <div style={styles.resultRow}>
          <span>Total per person:</span>
          <strong style={styles.resultValue}>${totalPerPerson.toFixed(2)}</strong>
        </div>
        <div style={styles.resultRow}>
          <span>Total Tip:</span>
          <span>${totalTip.toFixed(2)}</span>
        </div>
        <div style={styles.resultRow}>
          <span>Total Bill:</span>
          <span>${totalBill.toFixed(2)}</span>
        </div>
      </div>

      <button onClick={handleReset} style={styles.resetButton}>
        Reset
      </button>
    </div>
  );
};

// Simple inline styles for a clean, modern look
const styles = {
  container: {
    maxWidth: '400px',
    margin: '2rem auto',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    backgroundColor: '#ffffff',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
    color: '#333',
  },
  inputGroup: {
    marginBottom: '1.25rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    boxSizing: 'border-box',
  },
  slider: {
    width: '100%',
    margin: '0.5rem 0',
  },
  tipPresets: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '0.5rem',
    gap: '0.5rem',
  },
  presetButton: {
    flex: 1,
    padding: '0.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.2s',
  },
  divider: {
    border: '0',
    borderTop: '1px solid #eee',
    margin: '1.5rem 0',
  },
  resultsContainer: {
    backgroundColor: '#f9f9f9',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
  },
  resultRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.75rem',
    fontSize: '0.95rem',
    color: '#444',
  },
  resultValue: {
    fontSize: '1.25rem',
    color: '#28a745',
  },
  resetButton: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default TipCalculator;
