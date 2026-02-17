import { describe, it, expect, beforeEach, vi } from 'vitest';
import store from '../store';
import axios from 'axios';

// Mocking axios to prevent real API calls during testing
vi.mock('axios');

describe('Vuex Store - Task Management & API Handling', () => {
  
  beforeEach(() => {
    // Reset store state before each test to ensure isolation
    store.replaceState({
      tasks: [],
      loading: false,
      error: null,
      filter: 'all'
    });
    vi.clearAllMocks();
  });

  it('should add a new task to the local state (ADD_TASK)', () => {
    store.commit('ADD_TASK', { id: 1, title: 'Test Task', completed: false });
    expect(store.state.tasks.length).toBe(1);
    expect(store.state.tasks[0].title).toBe('Test Task');
  });

  it('should update an existing task state (UPDATE_TASK)', () => {
    store.state.tasks = [{ id: 1, title: 'Original Title', completed: false }];
    store.commit('UPDATE_TASK', { id: 1, title: 'Updated Title', completed: true });
    expect(store.state.tasks[0].title).toBe('Updated Title');
    expect(store.state.tasks[0].completed).toBe(true);
  });

  it('should correctly manage the loading state (SET_LOADING)', async () => {
    axios.get.mockResolvedValue({ data: [] });
    const promise = store.dispatch('fetchTasks');
    
    // Check if loading is active during the request
    expect(store.state.loading).toBe(true);
    
    await promise;
    // Check if loading is disabled after request completion
    expect(store.state.loading).toBe(false);
  });

  it('should handle network errors and update the error state', async () => {
    // Simulate a rejected API call
    axios.get.mockRejectedValue(new Error('Network Error'));
    
    await store.dispatch('fetchTasks');
    
    // Assert error handling logic (Point 21 of requirements)
    expect(store.state.error).toBe('Connection error'); 
    expect(store.state.loading).toBe(false); 
  });

  it('should filter tasks correctly based on the status (Getters)', () => {
    store.state.tasks = [
      { id: 1, completed: true },
      { id: 2, completed: false }
    ];
    store.state.filter = 'completed';
    
    const filtered = store.getters.filteredTasks;
    expect(filtered.length).toBe(1);
    expect(filtered[0].completed).toBe(true);
  });
});