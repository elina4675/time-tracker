import axios from 'axios';
import { Project, TimeEntry, CreateTimeEntryDto } from '../types';

const API_BASE_URL = 'http://localhost:3001';

// axios instance з базовими налаштуваннями
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json', 
  },
});

// API для роботи з проєктами
export const projectsApi = {
  // отримати всі проєкти (GET /projects)
  getAll: async (): Promise<Project[]> => {
    const response = await api.get<Project[]>('/projects');
    return response.data;  // масив проєктів
  },
};

// API для роботи з записами часу
export const timeEntriesApi = {
  // отримати всі записи (GET /time-entries)
  getAll: async (): Promise<TimeEntry[]> => {
    const response = await api.get<TimeEntry[]>('/time-entries');
    return response.data;  // масив записів з даними проєктів
  },

  // створити новий запис (POST /time-entries)
  create: async (data: CreateTimeEntryDto): Promise<TimeEntry> => {
    const response = await api.post<TimeEntry>('/time-entries', data);
    return response.data;  // пповертаємо створений запис
  },
};