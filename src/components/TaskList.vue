<template>
    <div class="mt-10">
      <nav class="flex gap-6 border-b border-slate-200 dark:border-slate-700 mb-6 px-2">
        <button 
          v-for="f in ['all', 'pending', 'completed']" 
          :key="f"
          @click="setFilter(f)"
          class="pb-3 text-sm font-medium transition-all relative capitalize"
          :class="currentFilter === f ? 'text-[#A50034] dark:text-[#ff4d6d]' : 'text-slate-400'"
        >
          {{ f === 'all' ? 'Todas' : f === 'pending' ? 'Pendientes' : f === 'completed' ? 'Hechas' : f }}
          <span v-if="currentFilter === f" class="absolute bottom-0 left-0 w-full h-0.5 bg-[#A50034]"></span>
        </button>
      </nav>
  
      <div class="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        
        <draggable 
          v-model="dragTasks" 
          item-key="id" 
          tag="ul" 
          class="divide-y divide-slate-100 dark:divide-slate-700"
          ghost-class="bg-slate-50"
          :animation="200"
        >
          <template #item="{ element: task }">
            <li class="group flex items-start gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-grab active:cursor-grabbing">
              
              <div class="pt-1 relative flex items-center">
                <input 
                  type="checkbox" 
                  :checked="task.completed" 
                  @change="toggleTask(task)"
                  @pointerdown.stop
                  @mousedown.stop
                  class="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 dark:border-slate-500 checked:bg-[#A50034] checked:border-[#A50034] transition-all"
                >
                <svg class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white transition-opacity" viewBox="0 0 14 14" fill="none">
                  <path d="M3 8L6 11L11 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
  
              <div class="flex-1 min-w-0 select-none">
                <h4 
                  class="text-sm font-semibold transition-all truncate" 
                  :class="task.completed ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-100'"
                >
                  {{ task.title }}
                </h4>
                <p class="text-xs text-slate-400 mt-0.5 truncate">{{ task.description || 'Sin descripción' }}</p>
              </div>
  
              <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button @click.stop="handleEdit(task)" class="p-1.5 text-slate-400 hover:text-[#A50034] transition-colors" title="Editar">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" stroke-width="2"></path></svg>
                </button>
                <button @click.stop="removeTask(task.id)" class="p-1.5 text-slate-400 hover:text-red-600 transition-colors" title="Eliminar">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-width="2"></path></svg>
                </button>
              </div>
            </li>
          </template>
        </draggable>
  
        <div v-if="tasks.length === 0" class="py-16 text-center text-slate-400 text-sm italic">
          No hay tareas para mostrar.
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  import { useStore } from 'vuex';
  import draggable from 'vuedraggable';
  
  /**
   * TaskList Component
   * Orchestrates the display, filtering, and sorting of tasks.
   */
  const store = useStore();
  
  const tasks = computed(() => store.getters.filteredTasks);
  const currentFilter = computed(() => store.state.filter);
  
  /**
   * Computed proxy for vuedraggable to handle reordering 
   * directly within the Vuex store.
   */
  const dragTasks = computed({
    get: () => tasks.value,
    set: (value) => store.commit('SET_TASKS', value)
  });
  
  const setFilter = (filter) => store.commit('SET_FILTER', filter);
  
  const toggleTask = (task) => store.commit('UPDATE_TASK', { ...task, completed: !task.completed });
  
  const removeTask = (id) => {
    if (confirm('¿Eliminar tarea permanentemente?')) {
      store.commit('DELETE_TASK', id);
    }
  };
  
  /**
   * Basic implementation of task editing using native prompts.
   * Updates the global state upon confirmation.
   */
  const handleEdit = (task) => {
    const newTitle = prompt("Editar título:", task.title);
    if (newTitle !== null) {
      const newDesc = prompt("Editar descripción:", task.description);
      store.commit('UPDATE_TASK', { 
        ...task, 
        title: newTitle.trim() || task.title,
        description: newDesc !== null ? newDesc.trim() : task.description
      });
    }
  };
  </script>