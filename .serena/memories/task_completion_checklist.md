# Task Completion Checklist

## Before Committing Code
1. **Type Checking**
   ```bash
   pnpm tc
   ```
   - Ensure no TypeScript errors
   - Fix any type issues before proceeding

2. **Code Quality**
   ```bash
   npx eslint src/ --fix
   ```
   - Run ESLint on modified files
   - Fix any linting issues
   - Ensure code follows project conventions

3. **Build Verification**
   ```bash
   pnpm build
   ```
   - Ensure production build succeeds
   - Check for any build-time errors
   - Verify dist folder is generated correctly

4. **Development Testing**
   ```bash
   pnpm dev
   ```
   - Start development server
   - Test new functionality manually
   - Verify no runtime errors in console
   - Check responsive design on different screen sizes

## Code Review Checklist
- [ ] TypeScript types are properly defined
- [ ] Vue components follow Composition API patterns
- [ ] UnoCSS utility classes are used appropriately
- [ ] PrimeVue components are used when applicable
- [ ] State management follows Pinia patterns
- [ ] API calls include proper error handling
- [ ] No console.log statements in production code
- [ ] Responsive design considerations

## Testing Considerations
- **Manual Testing**: Primary testing method (no automated tests)
- **Browser Testing**: Test in multiple browsers
- **Responsive Testing**: Test on different screen sizes
- **API Testing**: Verify API endpoints work correctly
- **User Flow Testing**: Test complete user journeys

## Performance Considerations
- Check bundle size impact
- Verify lazy loading for routes
- Ensure images are optimized
- Check for memory leaks in components