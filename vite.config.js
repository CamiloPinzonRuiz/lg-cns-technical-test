import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * Vite configuration for the LG CNS Task Management System.
 * Orchestrates the build process and Vue plugin integration.
 */
export default defineConfig({
  plugins: [vue()],
})