import React, { useState } from 'react';
import TimeEntryForm from './components/TimeEntryForm/TimeEntryForm';
import TimeEntryHistory from './components/TimeEntryHistory/TimeEntryHistory';
import './App.css';

function App() {
  // лічильник для оновлення історії
  // уоли створюється новий запис - збільшуємо на 1, і History перезавантажує дані
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Callback який викликається після створення запису
  const handleEntryCreated = () => {
    setRefreshTrigger((prev) => prev + 1);  // збільшуємо лічильник
  };

  return (
    <div className="App">
      {/* заголовок додатку */}
      <header className="App-header">
        <h1>Time Tracker</h1>
        <p>Track your work hours across different projects</p>
      </header>

      {/* основний контент */}
      <div className="App-content">
        {/* форма для додавання запису */}
        <TimeEntryForm onEntryCreated={handleEntryCreated} />
        
        {/* історія всіх записів */}
        <TimeEntryHistory refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

export default App;