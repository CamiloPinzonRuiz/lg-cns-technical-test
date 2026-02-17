# LG CNS - Task Management System (Technical Assessment)

Professional ToDo application developed for the LG CNS technical evaluation. This project demonstrates advanced skills in Vue 3, State Management, and Automated Testing.

## 🚀 Key Features

- **Full CRUD Operations**: Create, read, edit, and delete tasks with immediate UI updates.
- **State Management (Vuex)**: Centralized logic handling for tasks, loading states, and error management.
- **API Integration**: Simulated persistence using Axios with the JSONPlaceholder API.
- **Advanced Filtering**: Categorization by "All", "Pending", and "Completed".
- **Professional UI/UX**:
  - **Drag-and-Drop**: Manual task reordering (Bonus feature).
  - **Dark Mode**: High-contrast theme switching with persistent state.
  - **Responsive Design**: Tailored for mobile and desktop using Tailwind CSS.
- **Error & Loading Handling**: Visual feedback for API synchronization and network issues.

## 🧪 Testing Strategy

The project includes a robust testing suite using **Vitest** and **Vue Test Utils**, covering:
1. **Unit Tests**: Store mutations, actions, and getters.
2. **Component Tests**: UI rendering and Dark Mode logic.
3. **Integration Tests**: Data flow between components and global state.

## 🛠️ Setup & Installation

To run this project locally, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/CamiloPinzonRuiz/lg-cns-technical-test.git
2. **Install dependencies**:
   ```bash
   npm install
3. **Run in development mode**:
   ```bash
   npm run dev
   ```
   Once the server starts, open your browser at: http://localhost:5173
4. **Execute the test suite**:
   ```bash
   npm run test
5. **Build for production**:
   ```bash
   npm run build
## ⚙️ Configuration Files Included

* **`tailwind.config.js`**: Configured with `darkMode: 'class'` to support manual theme switching and optimized for production purging.
* **`vitest.config.js`**: Set up with `jsdom` environment and global testing support for Vue components.
* **`.gitignore`**: Properly configured to exclude `node_modules`, `dist`, and environment files.
* **`index.html`**: Custom branding including LG-specific favicon and metadata.

## 📝 Code Standards

* **English Codebase**: Logic, comments, and documentation in English to follow international standards.
* **Spanish Interface**: Localized UI to meet specific user requirements.
* **Solution Architecture**: Modular component structure and centralized state management for high maintainability.

---
Developed by **Camilo Pinzón** - Systems Engineer & Solutions Architect.
