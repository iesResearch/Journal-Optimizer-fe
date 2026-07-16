# Project Structure

## Root Directory
```
JO_code/
├── .serena/           # Serena project configuration
├── .vscode/          # VS Code settings
├── data/             # Static data files (tooltipText.json)
├── public/           # Public assets (images, favicon, redirects)
├── src/              # Source code
├── dist/             # Build output
├── node_modules/     # Dependencies
├── package.json      # Project configuration and dependencies
├── tsconfig.json     # TypeScript configuration
├── vite.config.js    # Vite build configuration
├── uno.config.ts     # UnoCSS configuration
├── eslint.config.js  # ESLint configuration
└── deploy.sh         # Deployment script
```

## Source Code Structure
```
src/
├── api/              # API endpoints and HTTP client
├── assets/           # Static assets (images, fonts, logos)
├── components/       # Vue components
│   ├── icon/        # Icon components
│   ├── journal/     # Journal-related components
│   ├── journalDetail/ # Journal detail components
│   └── searchHelper/ # Search helper components
├── router/           # Vue Router configuration
├── services/         # Business logic services
├── stores/           # Pinia state management stores
├── styles/           # Global CSS styles
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── views/            # Page-level Vue components
├── App.vue           # Root Vue component
└── main.js           # Application entry point
```

## Key Components
- **JournalCardCategory**: Journal display cards
- **AdvancedSearchView**: AI-powered search interface
- **JournalDetailView**: Detailed journal information
- **JournalCompareView**: Journal comparison interface
- **Search**: Main search functionality
- **SearchResultDisplayNewAPI**: Search results display

## State Management
- **journalSearch**: Search functionality and results
- **journalDetail**: Journal detail data
- **journalComparison**: Journal comparison data
- **userStore**: User authentication and profile
- **advancedSearch**: Advanced search features
- **searchFilter**: Search filtering and pagination

## API Structure
- RESTful API endpoints for journal data
- Authentication endpoints (login, register, password reset)
- Search and filtering endpoints
- Journal detail and comparison endpoints