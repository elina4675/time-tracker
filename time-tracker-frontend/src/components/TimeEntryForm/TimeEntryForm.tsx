import React, { useState, useEffect } from 'react';
import { Project, CreateTimeEntryDto } from '../../types';
import { projectsApi, timeEntriesApi } from '../../services/api';
import { getTodayDate } from '../../utils/dateUtils';
import './TimeEntryForm.css';

interface TimeEntryFormProps {
  onEntryCreated: () => void;  // callback коли запис створено, щоб оновити історію
}

const TimeEntryForm: React.FC<TimeEntryFormProps> = ({ onEntryCreated }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  
  const [formData, setFormData] = useState<CreateTimeEntryDto>({
    date: getTodayDate(),  // за замовчуванням воно сьогодні
    projectId: 0,
    hours: 0,
    description: '',
  });
  
  // state для UI станів
  const [loading, setLoading] = useState(false);      // чи зараз відбувається збереження
  const [error, setError] = useState<string | null>(null);  // текст помилки
  const [success, setSuccess] = useState(false);      // чи успішно збережено

  // при першому рендері завантажуємо проєкти
  useEffect(() => {
    loadProjects();
  }, []);  // якщо порожній масив = виконати 1 раз

  // завантажуємо проєкти з backend
  const loadProjects = async () => {
    try {
      const data = await projectsApi.getAll();  // GET /projects
      setProjects(data);
      
      // автоматично вибираємо першй проєкт
      if (data.length > 0) {
        setFormData((prev) => ({ ...prev, projectId: data[0].id }));
      }
    } catch (err) {
      setError('Failed to load projects');
    }
  };

  // обробка submit форми
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();  // не перезавантажувати сторінку
    setError(null);      // очищаємо попередню помилку
    setSuccess(false);   // очищаємо попередній success
    setLoading(true);    // показуємо "Saving..."

    try {
      // надсилаємо дані на backend (POST /time-entries)
      await timeEntriesApi.create(formData);
      setSuccess(true); 
      
      // очищаємо форму до початкових значень
      setFormData({
        date: getTodayDate(),
        projectId: projects[0]?.id || 0,
        hours: 0,
        description: '',
      });
      
      // викликаємо callback щоб оновити історію
      onEntryCreated();

      // 3 секунди і ховаємо success message
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (err: any) {
      // показуємо помилку від backend наприклад Cannot exceed 24 hours
      const errorMessage =
        err.response?.data?.message ||
        'Failed to create time entry. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);  // ховаємо "Saving..."
    }
  };

  // обробка зміни значень в полях форми
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    
    // оновлюємо formData, конвертуємо в number для projectId і hours
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'projectId' || name === 'hours' ? Number(value) : value,
    }));
  };

  return (
    <div className="time-entry-form">
      <h2>Add Time Entry</h2>
      <form onSubmit={handleSubmit}>
        
        {/* поле вибору дати */}
        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        {/* dropdown вибору проєкту */}
        <div className="form-group">
          <label htmlFor="projectId">Project *</label>
          <select
            id="projectId"
            name="projectId"
            value={formData.projectId}
            onChange={handleChange}
            required
          >
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        {/* поле вводу годин */}
        <div className="form-group">
          <label htmlFor="hours">Hours *</label>
          <input
            type="number"
            id="hours"
            name="hours"
            value={formData.hours || ''}
            onChange={handleChange}
            min="0.1"    
            max="24"     
            step="any"  
            required
          />
          <small>Between 0.1 and 24 hours</small>
        </div>

        {/* textarea для опису роботи */}
        <div className="form-group">
          <label htmlFor="description">Work Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            required
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        
        {success && <div className="success-message">Time entry created successfully!</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
};

export default TimeEntryForm;