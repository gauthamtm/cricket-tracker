# 🏏 CrickTracker - Cricket Match Tracker

A modern, comprehensive cricket match tracking application built with React, TypeScript, and Turbo monorepo architecture. Features real-time scoring, detailed analytics, and a beautiful peacock-themed UI.

## 🚀 Features

### Current Features (MVP)
- **Match Setup**: Create matches with different formats (5-over, T20, ODI, Test)
- **Modern UI**: Beautiful, accessible design with light peacock theme
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **TypeScript**: Fully typed for better development experience
- **Atomic Design**: Scalable component architecture

### Planned Features
- **Live Scoring**: Real-time ball-by-ball scoring interface
- **Player Management**: Comprehensive player profiles and statistics
- **Advanced Analytics**: Detailed match and player analytics with charts
- **Match History**: Browse and analyze past matches
- **Export Features**: Generate scorecards and match reports
- **Backend Integration**: Save matches to database
- **Multiple Themes**: Dark mode and additional theme options

## 🏗️ Architecture

This project uses a **Turbo monorepo** structure with atomic design patterns:

```
CrickTracker/
├── apps/                           # Microapplications
│   ├── match-tracker/             # Main match tracking app
│   ├── player-management/         # Player profiles & management
│   └── analytics/                 # Match analytics & insights
├── packages/                      # Shared packages
│   ├── ui/                       # Atomic design components
│   │   ├── atoms/               # Basic UI elements
│   │   ├── molecules/           # Component combinations
│   │   ├── organisms/           # Complex components
│   │   └── theme/              # Design system & themes
│   └── types/                   # Shared TypeScript types
└── turbo.json                   # Turbo configuration
```

### Design Patterns
- **Atomic Design**: Components organized as atoms, molecules, and organisms
- **Microapp Architecture**: Each major feature is a separate app
- **Shared Packages**: Common UI components and types shared across apps
- **State Management**: Zustand for lightweight, scalable state management

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Monorepo**: Turborepo for efficient builds and development
- **Styling**: Styled-components with theme system
- **Animation**: Framer Motion for smooth interactions
- **Routing**: React Router for navigation
- **State Management**: Zustand for app state
- **Charts**: Recharts for analytics (planned)
- **Build Tool**: React Scripts / Vite (configurable)

## 🎨 Design System

### Light Peacock Theme
The app features a beautiful light peacock theme:
- **Primary**: Deep teal (#00695C)
- **Secondary**: Teal (#009688)
- **Background**: Light cyan (#E0F7FA)
- **Accent**: Medium teal (#26A69A)

### Typography
- **Primary Font**: Inter (clean, modern)
- **Secondary Font**: Poppins (headings)
- **Responsive**: Scales appropriately across devices

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CrickTracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development servers**
   ```bash
   npm run dev
   ```

   This will start all apps in development mode:
   - Match Tracker: http://localhost:3000
   - Player Management: http://localhost:3001 (planned)
   - Analytics: http://localhost:3002 (planned)

### Available Scripts

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps for production
- `npm run lint` - Run linting across all packages
- `npm run test` - Run tests across all packages
- `npm run clean` - Clean build artifacts

## 📦 Package Structure

### Apps
- **`@cricket-tracker/match-tracker`**: Main application for match scoring and tracking
- **`@cricket-tracker/player-management`**: Player profiles, statistics, and team management
- **`@cricket-tracker/analytics`**: Advanced match analytics and reporting

### Packages
- **`@cricket-tracker/ui`**: Shared UI components and design system
- **`@cricket-tracker/types`**: Shared TypeScript type definitions

## 🏏 Cricket Features

### Match Formats Supported
- **5-Over Matches**: Quick format (current focus)
- **T20**: 20 overs per side (planned)
- **ODI**: 50 overs per side (planned)
- **Test**: Multi-day format (planned)

### Statistics Tracked
- **Batting**: Runs, balls faced, strike rate, boundaries
- **Bowling**: Overs, wickets, economy rate, dot balls
- **Fielding**: Catches, run-outs, stumpings
- **Team**: Total scores, run rates, partnerships

## 🎯 Roadmap

### Phase 1 (Current) - MVP
- [x] Project setup with Turbo monorepo
- [x] Basic UI components and theme system
- [x] Match setup flow
- [x] Responsive design
- [ ] Live scoring interface
- [ ] Basic scorecard display

### Phase 2 - Enhanced Features
- [ ] Player management system
- [ ] Detailed match analytics
- [ ] Export and sharing features
- [ ] Multiple theme support
- [ ] Mobile app optimization

### Phase 3 - Backend & Advanced Features
- [ ] Backend API development
- [ ] Database integration
- [ ] User authentication
- [ ] Cloud deployment
- [ ] Real-time collaboration
- [ ] Advanced statistics and insights

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for details on:
- Code standards and conventions
- Development workflow
- Testing requirements
- Pull request process

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by modern cricket scoring applications
- Built with the React and TypeScript communities' best practices
- Design influenced by material design principles

---

**Happy Cricket Tracking! 🏏**

For questions or support, please open an issue in the repository.
