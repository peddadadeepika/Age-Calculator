import React, { useState } from 'react';
import './App.css'; // Make sure you have this CSS file

function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState('');

  const calculateAge = () => {
    if (!birthDate) {
      setResult('Please enter your birthdate.');
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();

    let d1 = birth.getDate();
    let m1 = birth.getMonth() + 1;
    let y1 = birth.getFullYear();

    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    let d3, m3, y3;
    y3 = y2 - y1;

    if (m2 >= m1) {
      m3 = m2 - m1;
    } else {
      y3--;
      m3 = 12 + m2 - m1;
    }

    if (d2 >= d1) {
      d3 = d2 - d1;
    } else {
      m3--;
      d3 = getDaysInMonth(y1, m1) + d2 - d1;
    }

    if (m3 < 0) {
      m3 = 11;
      y3--;
    }

    setResult(`You are ${y3} years, ${m3} months, and ${d3} days old.`);
  };

  const getDaysInMonth = (year, month) => {
    return new Date(year, month , 0).getDate(); // month is 0-based
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>
          JavaScript <br />
          <span>Age Calculator</span>
        </h1>
        <div className="input-box">
          <input
            type="date"
            value={birthDate}
            max={new Date().toISOString().split('T')[0]}
            onChange={(e) => setBirthDate(e.target.value)}
          />
          <button onClick={calculateAge}>Calculate</button>
        </div>
        <p id="result">{result}</p>
      </div>
    </div>
  );
}

export default AgeCalculator;
