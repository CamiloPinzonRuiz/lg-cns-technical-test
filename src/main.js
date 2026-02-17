import { createApp } from 'vue';
import store from './store';
import App from './App.vue';

// Global styles including Tailwind CSS
import './style.css';

/**
 * Initialize the Vue 3 application.
 * Injects the Vuex store for global state management 
 * as required by the LG CNS technical specifications.
 */
const app = createApp(App);

app.use(store);

app.mount('#app');