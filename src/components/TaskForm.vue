<template>
    <div 
      class="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border transition-all duration-300 overflow-hidden group relative z-20"
      :class="isFocused ? 'border-slate-300 dark:border-slate-600 ring-4 ring-slate-100 dark:ring-slate-800 shadow-lg' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'"
    >
      <form @submit.prevent="handleSubmit">
        <div class="flex items-start px-5 py-4">
          <div class="mr-4 mt-1 text-slate-300 dark:text-slate-500 transition-colors group-hover:text-slate-400 dark:group-hover:text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          
          <div class="flex-1">
            <input 
              v-model="form.title"
              @focus="isFocused = true"
              @blur="checkBlur"
              type="text" 
              placeholder="Escribe una nueva tarea..." 
              class="w-full outline-none text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 bg-transparent text-lg font-medium transition-colors"
            />
            
            <div 
              class="overflow-hidden transition-all duration-300 ease-in-out"
              :class="isFocused || form.description ? 'max-h-20 opacity-100 mt-2' : 'max-h-0 opacity-0'"
            >
               <input 
                v-model="form.description"
                type="text" 
                placeholder="Añadir detalles (opcional)" 
                class="w-full outline-none text-sm text-slate-500 dark:text-slate-400 placeholder-slate-300 dark:placeholder-slate-600 bg-transparent"
              />
            </div>
          </div>
        </div>
  
        <div 
          v-show="isFocused" 
          class="bg-slate-50 dark:bg-[#0f172a]/30 px-5 py-2 flex justify-end items-center gap-4 border-t border-slate-100 dark:border-slate-700/50 min-h-[50px]"
        >
          <transition name="fade">
            <div v-if="form.title" class="flex items-center gap-3">
              <span class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider hidden sm:block">
                Presiona Enter ↵
              </span>
              <button 
                type="submit"
                class="bg-[#A50034] text-white px-5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide hover:bg-[#85002a] transition-all shadow-sm active:scale-95 shadow-red-900/20"
              >
                Guardar Tarea
              </button>
            </div>
          </transition>
        </div>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive } from 'vue';
  import { useStore } from 'vuex';
  
  /**
   * TaskForm Component
   * Manages the interactive form for creating new tasks.
   */
  const store = useStore();
  const isFocused = ref(false);
  const form = reactive({ title: '', description: '' });
  
  /**
   * Handles the focus-out event to hide details 
   * if the form is empty.
   */
  const checkBlur = () => {
    setTimeout(() => {
      if (!form.title && !form.description) {
        isFocused.value = false;
      }
    }, 200);
  };
  
  /**
   * Dispatches the creation action to Vuex.
   * Ensures local state is cleared upon submission.
   */
  const handleSubmit = () => {
    if (!form.title.trim()) return;
  
    const newTask = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      completed: false,
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
    };
  
    // Important: Use 'createTask' action to maintain consistency with the API flow
    store.dispatch('createTask', newTask);
    
    // Form Reset
    form.title = '';
    form.description = '';
  };
  </script>
  
  <style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.2s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  </style>