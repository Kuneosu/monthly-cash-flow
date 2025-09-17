# Monthly Cash Flow Tracker

A comprehensive monthly cash flow tracking application built with modern web technologies.

## Features

### Core Functionality
- **Income/Expense Tracking**: Record and categorize financial transactions
- **Monthly Reports**: Visualize cash flow patterns and trends
- **Category Management**: Organize transactions with custom categories
- **Data Import/Export**: CSV and Excel file support for data portability
- **Real-time Sync**: Live data synchronization across devices

### User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Intuitive Interface**: Clean, user-friendly design with accessibility features
- **Fast Performance**: Optimized loading and interaction speeds
- **Offline Support**: Continue working even without internet connection

## Technology Stack

### Frontend
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **State Management**: Zustand for global state
- **Charts**: Chart.js for data visualization
- **Testing**: React Testing Library + Jest

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **API**: Supabase REST API
- **Real-time**: Supabase Realtime subscriptions

### Development Tools
- **Code Quality**: ESLint, Prettier
- **Testing**: Playwright for E2E testing
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel/Netlify

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Main application pages
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── stores/             # Zustand stores
└── tests/              # Test files
```

## Getting Started

1. **Environment Setup**
   ```bash
   npm install
   cp .env.example .env.local
   # Configure Supabase credentials
   ```

2. **Database Setup**
   ```bash
   # Run Supabase migrations
   npm run db:migrate
   ```

3. **Development**
   ```bash
   npm run dev
   ```

4. **Testing**
   ```bash
   npm run test
   npm run test:e2e
   ```

## Contributing

1. Follow the established code style and conventions
2. Write tests for new features
3. Use semantic commit messages in Korean
4. Ensure accessibility compliance (WCAG 2.1 AA)

## License

MIT License - see LICENSE file for details