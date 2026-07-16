# Development Commands

## Package Manager
- **pnpm** - Primary package manager (evidenced by pnpm-lock.yaml)

## Development Server
```bash
pnpm dev          # Start development server on port 3333
pnpm serve        # Preview production build
```

## Building
```bash
pnpm build        # Build for production and create dist.7z
```

## Type Checking
```bash
pnpm tc           # Run TypeScript type checking (vue-tsc --noEmit)
```

## Code Quality
```bash
# ESLint is configured but no specific script in package.json
# Run manually with:
npx eslint src/   # Lint source files
npx eslint --fix  # Auto-fix linting issues
```

## Testing
- **No testing framework** currently configured
- **No test scripts** in package.json
- **Vitest** appears in dependencies but not configured

## Development Tools
- **UnoCSS Inspector** - Available during development
- **Vite Dev Tools** - Built-in Vite development features
- **Auto-import** - Automatic import management
- **Component Auto-import** - Automatic component registration

## Browser Support
- Modern browsers with ES2022 support
- No specific browser targeting mentioned

## Environment
- **Development**: Port 3333 (Vite dev server)
- **Production**: Port 3000 (Vite preview server)
- **Base URL**: `/jo/` (configured in router)