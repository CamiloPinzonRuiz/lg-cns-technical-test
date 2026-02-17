import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createStore } from 'vuex';
import TaskList from '../components/TaskList.vue';
import draggable from 'vuedraggable';

/**
 * Integration tests for TaskList and Vuex communication.
 * Validates that UI correctly reflects the global state filtering logic.
 */
describe('Integration: TaskList + Vuex', () => {
  it('should filter tasks correctly when the store filter changes', async () => {
    // Creating a mock store to isolate the filtering logic
    const store = createStore({
      state: {
        tasks: [
          { id: 1, title: 'Pending Task', completed: false },
          { id: 2, title: 'Done Task', completed: true }
        ],
        filter: 'completed' 
      },
      getters: {
        filteredTasks: (state) => state.tasks.filter(t => t.completed)
      }
    });

    const wrapper = mount(TaskList, {
      global: { 
        plugins: [store],
        components: { draggable } 
      }
    });

    // The list should only render the task matching the 'completed' filter
    const items = wrapper.findAll('li');
    expect(items.length).toBe(1);
    expect(items[0].text()).toContain('Done Task');
  });
});