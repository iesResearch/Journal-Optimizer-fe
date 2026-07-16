# Design Patterns and Guidelines

## Vue.js Patterns
- **Composition API**: Use `<script setup>` syntax consistently
- **Reactive State**: Use `ref()` for primitives, `reactive()` for objects
- **Computed Properties**: Use `computed()` for derived state
- **Lifecycle Hooks**: Use `onMounted()`, `onUnmounted()` appropriately

## Component Architecture
- **Single Responsibility**: Each component has one clear purpose
- **Props Down, Events Up**: Data flows down via props, events bubble up
- **Composition**: Use composables for shared logic
- **Lazy Loading**: Route components are loaded dynamically

## State Management (Pinia)
- **Store per Feature**: Separate stores for different domains
- **Actions for Async**: Handle API calls in store actions
- **Computed for Derived**: Use computed properties for filtered/processed data
- **Reactive Updates**: Update state reactively for UI updates

## API Integration
- **Centralized API**: API functions in dedicated modules
- **Error Handling**: Consistent error handling patterns
- **Loading States**: Track loading states for better UX
- **Abort Control**: Handle request cancellation

## Styling Approach
- **Utility-First CSS**: Use UnoCSS utility classes primarily
- **Component Libraries**: Leverage PrimeVue for complex components
- **Responsive Design**: Mobile-first approach with utility classes
- **Theme Consistency**: Use PrimeVue Aura theme with custom colors

## Performance Patterns
- **Lazy Loading**: Routes and heavy components
- **Virtual Scrolling**: For large lists (if implemented)
- **Debounced Search**: Prevent excessive API calls
- **Memoization**: Use computed properties for expensive calculations

## Error Handling
- **User-Friendly Messages**: Clear error messages for users
- **Graceful Degradation**: Handle API failures gracefully
- **Loading States**: Show loading indicators during operations
- **Validation**: Form validation with Vuelidate and Zod

## Accessibility
- **Semantic HTML**: Use proper HTML elements
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Ensure keyboard accessibility
- **Focus Management**: Proper focus handling

## Code Organization
- **Feature-Based**: Organize by feature rather than type
- **Barrel Exports**: Use index files for clean imports
- **Type Safety**: Comprehensive TypeScript usage
- **Consistent Naming**: Follow established naming conventions