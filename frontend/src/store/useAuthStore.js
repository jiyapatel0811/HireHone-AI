import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  // When the app boots, check if a token is already saved in the browser
  token: localStorage.getItem('hirehone_token') || null,
  
  // The Login Action
  login: (user, token) => {
    localStorage.setItem('hirehone_token', token); // Save permanently to browser
    set({ user, token });
  },
  
  // The Logout Action (The Eject Button)
  logout: () => {
    localStorage.removeItem('hirehone_token'); // Destroy the browser token
    set({ user: null, token: null });
  }
}));