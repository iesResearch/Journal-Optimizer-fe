# Essential Commands for Development

## Package Management
```bash
pnpm install        # Install dependencies
pnpm add <package>  # Add new dependency
pnpm remove <package> # Remove dependency
pnpm update         # Update dependencies
```

## Development
```bash
pnpm dev            # Start development server (port 3333)
pnpm serve          # Preview production build
pnpm build          # Build for production
pnpm tc             # TypeScript type checking
```

## Code Quality
```bash
npx eslint src/     # Lint source files
npx eslint src/ --fix # Auto-fix linting issues
npx eslint --print-config src/ # Show ESLint configuration
```

## Git Operations (Windows Git Bash)
```bash
git status          # Check repository status
git add .           # Stage all changes
git commit -m "message" # Commit changes
git push            # Push to remote
git pull            # Pull from remote
git branch          # List branches
git checkout <branch> # Switch branches
```

## File Operations
```bash
ls                  # List files (Git Bash)
cd <directory>      # Change directory
pwd                 # Show current directory
mkdir <name>        # Create directory
rm <file>           # Remove file
cp <source> <dest>  # Copy file
mv <source> <dest>  # Move/rename file
```

## Search and Navigation
```bash
grep "pattern" <file> # Search in file
find . -name "*.vue"  # Find Vue files
grep -r "pattern" src/ # Search recursively in src
```

## Build and Deploy
```bash
pnpm build          # Build project
# Check dist/ folder for build output
# Use deploy.sh for server deployment
```

## Development Tools
- **VS Code** - Primary IDE with Vue and TypeScript extensions
- **UnoCSS Inspector** - Available during development
- **Vite Dev Tools** - Built-in development features
- **Browser Dev Tools** - For debugging and testing

## Ports
- **Development**: 3333 (pnpm dev)
- **Preview**: 3000 (pnpm serve)
- **Base URL**: /jo/ (configured in router)