import React, { useState, useEffect } from 'react';
import { TimeEntry, GroupedEntries } from '../../types';
import { timeEntriesApi } from '../../services/api';
import { formatDisplayDate } from '../../utils/dateUtils';
import './TimeEntryHistory.css';

// props які приймає компонент
interface TimeEntryHistoryProps {
  refreshTrigger: number;  // уоли змінюється, то перезавантажуємо дані
}

const TimeEntryHistory: React.FC<TimeEntryHistoryProps> = ({ refreshTrigger }) => {
  // state для записів та UI станів
  const [entries, setEntries] = useState<TimeEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // завантажуємо записи при першому рендері та коли refreshTrigger змінюється
  useEffect(() => {
    loadEntries();
  }, [refreshTrigger]);  // перезавантажуємо коли створено новий запис

  // завантажує всі записи з backend
  const loadEntries = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await timeEntriesApi.getAll();  // GET /time-entries
      setEntries(data);
    } catch (err) {
      setError('Failed to load time entries');
    } finally {
      setLoading(false);
    }
  };

  // групує записи по датах
  // приклад: { "2026-01-15": [entry1, entry2], "2026-01-14": [entry3] }
  const groupEntriesByDate = (): GroupedEntries => {
    const grouped: GroupedEntries = {};
    
    entries.forEach((entry) => {
      // беремо тільки дату без часу (YYYY-MM-DD)
      const date = entry.date.split('T')[0];
      
      // якщо масив для цієї дати ще не існує - створюємо
      if (!grouped[date]) {
        grouped[date] = [];
      }
      
      // Додаємо запис в масив цієї дати
      grouped[date].push(entry);
    });
    
    return grouped;
  };

  // рахує загальну кількість годин для масиву записів
  const calculateTotalHours = (entries: TimeEntry[]): number => {
    return entries.reduce((sum, entry) => sum + entry.hours, 0);
  };

  // рахує загальну кількість годин по всіх записах
  const calculateGrandTotal = (): number => {
    return calculateTotalHours(entries);
  };

  // роказуємо loading spinner
  if (loading) {
    return (
      <div className="time-entry-history">
        <h2>Entry History</h2>
        <div className="loading">Loading entries...</div>
      </div>
    );
  }

  // показуємо помилку
  if (error) {
    return (
      <div className="time-entry-history">
        <h2>Entry History</h2>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  // якщо немає записів
  if (entries.length === 0) {
    return (
      <div className="time-entry-history">
        <h2>Entry History</h2>
        <div className="empty-state">No time entries yet. Add your first entry above!</div>
      </div>
    );
  }

  // групуємо записи по датах
  const groupedEntries = groupEntriesByDate();
  
  // сортуємо дати в зворотному порядку, найновіші зверху
  const sortedDates = Object.keys(groupedEntries).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="time-entry-history">
      <h2>Entry History</h2>
      
      {/* загальна сума годин по всіх записах */}
      <div className="grand-total">
        <strong>Grand Total:</strong> {calculateGrandTotal().toFixed(1)} hours
      </div>
    
      {/* записи згруповані по датах */}
      {sortedDates.map((date) => {
        const dateEntries = groupedEntries[date];  // всі записи для цієї дати
        const dailyTotal = calculateTotalHours(dateEntries);  // сума годин за день
        
        return (
          <div key={date} className="date-group">
            {/* заголовок дати з загальною сумою */}
            <div className="date-header">
              <h3>{formatDisplayDate(date)}</h3>
              <span className="daily-total">{dailyTotal.toFixed(1)} hours</span>
            </div>
            
            {/* таблиця записів для цієї дати */}
            <table className="entries-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Hours</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {dateEntries.map((entry) => (
                  <tr key={entry.id}>
                    <td>{entry.project.name}</td>
                    <td>{entry.hours}</td>
                    <td>{entry.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
};

export default TimeEntryHistory;