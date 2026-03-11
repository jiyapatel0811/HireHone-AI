import { create } from 'zustand';

/**
 * HIREHONE CANDIDATE STORE
 * Manages the global state of analyzed resumes and the active "Spotlight" view.
 */
export const useCandidateStore = create((set) => ({
  // The Matrix: Starts empty, populated by MongoDB on Dashboard load
  candidates: [],
  
  // The Spotlight: Tracks which candidate is currently being viewed in the side panel
  selectedCandidate: null,

  // Action: Hydrate the store with the full list from the backend
  setCandidates: (candidates) => set({ candidates }),

  // Action: Open the side panel for a specific candidate
  setSelectedCandidate: (candidate) => set({ selectedCandidate: candidate }),

  // Action: Close the side panel
  clearSelectedCandidate: () => set({ selectedCandidate: null }),

  // Action: Update a single candidate (Useful for re-analyzing or manual edits)
  updateCandidate: (updatedCandidate) => set((state) => ({
    candidates: state.candidates.map((c) => 
      (c._id === updatedCandidate._id ? updatedCandidate : c)
    )
  })),
}));