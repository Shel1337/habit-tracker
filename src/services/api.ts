import { Habit } from '../types/habits';

const API_URL = 'http://localhost:3001';

const request = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
};

export const habitsApi = {
  async getHabits(): Promise<Habit[]> {
    return request<Habit[]>(`${API_URL}/habits`);
  },

  async addHabit(name: string): Promise<Habit> {
    return request<Habit>(`${API_URL}/habits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, progress: 0 }),
    });
  },

  async updateHabit(id: number, progress: number): Promise<Habit> {
    return request<Habit>(`${API_URL}/habits/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress }),
    });
  },

  async updateHabitName(id: number, name: string): Promise<Habit> {
    return request<Habit>(`${API_URL}/habits/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
  },

  async deleteHabit(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/habits/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
    }
  },
};
