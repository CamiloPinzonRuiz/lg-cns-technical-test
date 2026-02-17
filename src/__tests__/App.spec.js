import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'
import store from '../store'

/**
 * UI Component tests for the main App container.
 * Verifies corporate branding and theme switching functionality.
 */
describe('App.vue - UI Components', () => {
  it('should render the corporate application title', () => {
    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    // Ensuring the "LG CNS" brand is visible to the user
    expect(wrapper.text()).toContain('CNS')
  })

  it('should apply the dark class when the theme toggle is clicked', async () => {
    const wrapper = mount(App, {
      global: { plugins: [store] }
    })
    
    // Locating the theme toggle button and simulating a click event
    const themeButton = wrapper.find('button')
    await themeButton.trigger('click')
    
    // Validating dark mode requirement (Part 4 of technical test)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})