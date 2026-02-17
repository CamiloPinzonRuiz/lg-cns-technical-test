import { createStore } from 'vuex';
import axios from 'axios';

/**
 * Centralized state management for the Task Application.
 * Handles API persistence, global state, and business logic for task filtering.
 */
export default createStore({
  state: {
    tasks: [],
    loading: false,
    error: null,
    filter: 'all'
  },
  
  mutations: {
    // State updates for API data and UI feedback
    SET_TASKS(state, tasks) { state.tasks = tasks; },
    SET_LOADING(state, status) { state.loading = status; },
    SET_ERROR(state, message) { state.error = message; },
    SET_FILTER(state, filter) { state.filter = filter; },
    
    // Local CRUD operations for immediate UI response
    ADD_TASK(state, task) { 
      state.tasks.unshift(task); 
    },
    DELETE_TASK(state, id) { 
      state.tasks = state.tasks.filter(t => t.id !== id); 
    },
    UPDATE_TASK(state, updatedTask) {
      const index = state.tasks.findIndex(t => t.id === updatedTask.id);
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...updatedTask };
      }
    }
  },

  actions: {
    /**
     * Fetches initial tasks from the REST API.
     * Manages loading states and handles potential connection errors.
     */
    async fetchTasks({ commit }) {
      commit('SET_LOADING', true);
      commit('SET_ERROR', null);
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=5');
        
        // Mapping API response to the local task structure
        const tasks = response.data.map(t => ({
          id: t.id,
          title: t.title,
          description: "Synced from API",
          completed: t.completed
        }));
        
        commit('SET_TASKS', tasks);
      } catch (e) {
        commit('SET_ERROR', 'Connection error');
      } finally {
        commit('SET_LOADING', false);
      }
    }
  },

  getters: {
    /**
     * Returns a filtered list of tasks based on the current filter state.
     */
    filteredTasks: (state) => {
      switch (state.filter) {
        case 'completed':
          return state.tasks.filter(t => t.completed);
        case 'pending':
          return state.tasks.filter(t => !t.completed);
        default:
          return state.tasks;
      }
    }
  }
});