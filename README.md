# MathWarrior - Interactive Math Learning Platform

## Overview

MathWarrior is a comprehensive K-12 mathematics learning platform that combines research-backed pedagogy with engaging game-based learning. The platform uses adaptive AI to personalize learning paths while maintaining high engagement through true mathematical gamification.

## Key Features

- **Full K-12 Coverage**: Pre-K through 12th grade mathematics curriculum
- **Adaptive Learning AI**: Real-time personalization based on student performance
- **Game-Based Learning**: Multiple game types tailored to developmental stages
- **Comprehensive Profiles**: Track progress, achievements, and learning analytics
- **Scoring System**: XP, badges, achievements, and leaderboards
- **Accessibility First**: Full UDL (Universal Design for Learning) implementation
- **Safe Social Features**: Moderated collaboration and competition

## Project Structure

```
mathwarrior/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── models/         # Database models
│   │   ├── controllers/    # API controllers
│   │   ├── services/       # Business logic
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── utils/          # Utility functions
│   │   └── ai/             # Adaptive learning AI
│   ├── config/             # Configuration files
│   └── tests/              # Backend tests
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   ├── assets/         # Images, sounds, fonts
│   │   └── styles/         # CSS/SCSS files
│   └── public/             # Static files
├── database/               # Database schemas and migrations
├── docs/                   # Documentation
│   ├── wireframes/         # UI/UX wireframes
│   ├── game-design/        # Game design documents
│   ├── pitch-deck/         # Investor materials
│   └── templates/          # Content templates
└── scripts/                # Utility scripts

```

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (primary), Redis (caching)
- **AI/ML**: TensorFlow.js / Python microservice
- **Authentication**: JWT + OAuth2
- **API**: RESTful + WebSocket for real-time features

### Frontend
- **Framework**: React 18+
- **Game Engine**: Phaser 3 / Three.js
- **State Management**: Redux Toolkit
- **UI Library**: Material-UI + Custom components
- **Build Tool**: Vite
- **PWA**: Workbox

### Infrastructure
- **Hosting**: AWS / Azure
- **CDN**: CloudFront
- **CI/CD**: GitHub Actions
- **Monitoring**: DataDog / New Relic

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/mathwarrior.git
cd mathwarrior
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# Edit .env files with your configuration
```

5. Set up database
```bash
cd backend
npm run db:migrate
npm run db:seed
```

6. Start development servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Development

### Backend Development
```bash
cd backend
npm run dev          # Start development server
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run lint         # Lint code
```

### Frontend Development
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run tests
npm run lint         # Lint code
```

## Research Foundation

MathWarrior is built on peer-reviewed research:
- **Gamification**: 83% motivation increase (TalentLMS 2024)
- **Flow State**: 59.5% of learning variance
- **Adaptive Learning**: 30-50% outcome improvement
- **Spaced Learning**: 200% retention improvement

## Documentation

- [Technical Architecture](docs/technical-architecture.md)
- [API Documentation](docs/api-documentation.md)
- [Game Design Documents](docs/game-design/)
- [Content Creation Guide](docs/templates/)
- [Accessibility Guidelines](docs/accessibility.md)

## License

Copyright (c) 2024 MathWarrior. All rights reserved.

## Contact

For questions or support, contact: team@mathwarrior.com
