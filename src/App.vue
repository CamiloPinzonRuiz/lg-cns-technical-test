<template>
  <div class="min-h-screen bg-[#F8FAFC] dark:bg-[#0f172a] text-[#1e293b] dark:text-slate-200 font-sans transition-colors duration-300 pb-20">
    
    <main class="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      
      <header class="flex items-center justify-between mb-10">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-[#A50034] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-red-900/20 tracking-tighter">
            LG
          </div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            CNS <span class="text-slate-400 font-normal">Tasks</span>
          </h1>
        </div>
        
        <div class="flex items-center gap-3">
          <button 
            @click="toggleDarkMode" 
            class="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors"
            title="Toggle theme"
          >
            {{ isDarkMode ? '☀️' : '🌙' }}
          </button>
          <div class="w-10 h-10 rounded-full bg-slate-200 border-2 border-white dark:border-slate-700 shadow-sm overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" class="w-full h-full" />
          </div>
        </div>
      </header>

      <div v-if="loading" class="text-center py-10">
        <div class="inline-block animate-spin rounded-full h-6 w-6 border-2 border-[#A50034] border-t-transparent"></div>
        <p class="mt-2 text-sm text-slate-400">Synchronizing data...</p>
      </div>
      
      <div v-else-if="error" class="bg-red-50 border-l-4 border-[#A50034] p-4 mb-8 text-[#A50034] text-sm font-medium rounded-r">
        ⚠️ {{ error }}
      </div>

      <div v-else>
        <div class="mb-10 relative z-10">
          <TaskForm /> 
        </div>

        <TaskList />
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import TaskForm from './components/TaskForm.vue';
import TaskList from './components/TaskList.vue';

/**
 * Root Application Component
 * Manages global theme switching and initial data orchestration.
 */
const store = useStore();
const isDarkMode = ref(false);

const loading = computed(() => store.state.loading);
const error = computed(() => store.state.error);

/**
 * Persists theme preference at the document level 
 * to ensure Tailwind's 'dark' modifier works globally.
 */
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value;
  document.documentElement.classList.toggle('dark', isDarkMode.value);
};

// Initial API fetch on application mount
onMounted(() => {
  store.dispatch('fetchTasks');
});
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  font-family: 'Inter', sans-serif;
}
</style>