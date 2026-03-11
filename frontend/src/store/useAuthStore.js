import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  // Check if a token already exists in the browser's memory
  token: localStorage.getItem('hirehone_token') || null, 
  
  // Action to log in
  login: (userData, token) => {
    localStorage.setItem('hirehone_token', token);
    set({ user: userData, token });
  },
  
  // Action to log out
  logout: () => {
    localStorage.removeItem('hirehone_token');
    set({ user: null, token: null });
  }
}));