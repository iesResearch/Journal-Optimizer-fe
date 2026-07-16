# Code Style and Conventions

## Language & Framework
- **Vue 3 Composition API** - Uses `<script setup>` syntax with TypeScript
- **TypeScript** - Strict mode enabled with comprehensive type checking
- **ES2022** - Modern JavaScript features and modules

## Naming Conventions
- **Components**: PascalCase (e.g., `JournalCardCategory.vue`, `AdvancedSearchView.vue`)
- **Files**: kebab-case for Vue components, camelCase for utilities
- **Variables/Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Stores**: camelCase with 'Store' suffix (e.g., `useJournalSearchStore`)

## File Structure
- **Components**: Organized by feature/domain (e.g., `journal/`, `journalDetail/`, `searchHelper/`)
- **Stores**: Pinia stores with TypeScript interfaces
- **API**: Separate API modules for different endpoints
- **Types**: TypeScript type definitions in dedicated files
- **Utils**: Utility functions and helpers

## Vue Component Structure
```vue
<script setup lang="ts">
// Imports first
// Store usage
// Reactive variables
// Computed properties
// Functions
</script>

<template>
  <!-- Template with UnoCSS utility classes -->
</template>

<style>
/* Component-specific styles if needed */
</style>
```

## State Management
- **Pinia stores** with Composition API syntax
- **Reactive state** using `ref()` and `reactive()`
- **Computed properties** for derived state
- **Actions** for async operations

## CSS/Styling
- **UnoCSS utility classes** as primary styling method
- **PrimeVue components** for complex UI elements
- **Custom CSS** only when necessary
- **Responsive design** with utility-first approach

## TypeScript
- **Strict mode** enabled
- **Interface definitions** for API responses and component props
- **Type imports** from dedicated type files
- **Generic types** for reusable components