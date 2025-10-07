# LinkUp Frontend

Modern React frontend for the LinkUp team communication platform.

## Features

- **Real-time Chat**: WebSocket-based messaging with typing indicators
- **Modern UI**: Built with Tailwind CSS and Framer Motion
- **TypeScript**: Full type safety throughout the application
- **State Management**: Zustand for efficient state management
- **Authentication**: JWT-based authentication with 2FA support
- **File Uploads**: Drag & drop file uploads with image preview
- **Responsive Design**: Mobile-first responsive design
- **Dark Mode**: Built-in dark mode support
- **Notifications**: Real-time notifications and mentions
- **Achievements**: Gamification system with achievements and levels
- **Analytics**: User activity tracking and analytics
- **Admin Panel**: Comprehensive admin interface

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **Socket.io** - WebSocket client
- **React Hook Form** - Form handling
- **React Query** - Data fetching
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- LinkUp backend running on port 8080

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout component
│   ├── Sidebar.tsx    # Navigation sidebar
│   ├── Header.tsx     # Top header
│   ├── ChatMessages.tsx # Message display
│   ├── ChatInput.tsx  # Message input
│   ├── RoomList.tsx   # Room list
│   ├── UserList.tsx   # User list
│   └── ...
├── pages/              # Page components
│   ├── LoginPage.tsx  # Login page
│   ├── RegisterPage.tsx # Registration page
│   ├── ChatPage.tsx   # Main chat page
│   ├── ProfilePage.tsx # User profile
│   ├── AdminPage.tsx  # Admin panel
│   └── ...
├── services/           # API and WebSocket services
│   ├── api.ts         # API client
│   └── websocket.ts   # WebSocket service
├── stores/             # Zustand stores
│   └── index.ts       # State management
├── types/              # TypeScript type definitions
│   └── index.ts       # All types
├── App.tsx            # Main app component
├── index.tsx          # Entry point
└── index.css          # Global styles
```

## Key Features

### Authentication
- JWT-based authentication
- Two-factor authentication (2FA)
- Secure password requirements
- Session management

### Real-time Chat
- WebSocket connections
- Typing indicators
- Message reactions
- File uploads
- Message search

### User Management
- Role-based permissions
- User profiles
- Online/offline status
- Activity tracking

### Advanced Features
- Polls and voting
- Mentions and notifications
- Achievement system
- Analytics dashboard
- Admin panel

## API Integration

The frontend communicates with the backend through:

- **REST API**: For CRUD operations
- **WebSocket**: For real-time features
- **File Upload**: For media sharing

## Styling

The application uses Tailwind CSS with custom components:

- **Design System**: Consistent colors, typography, and spacing
- **Components**: Reusable UI components with variants
- **Responsive**: Mobile-first responsive design
- **Dark Mode**: Built-in dark mode support

## State Management

Zustand stores manage:

- **Auth Store**: User authentication state
- **Chat Store**: Chat rooms and messages
- **Notification Store**: Notifications and mentions
- **Theme Store**: UI theme preferences

## Development

### Code Style
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Component-based architecture

### Testing
```bash
npm test
```

### Linting
```bash
npm run lint
```

## Deployment

The frontend can be deployed to:

- **Vercel**: Recommended for React apps
- **Netlify**: Static site hosting
- **AWS S3**: Static website hosting
- **Docker**: Containerized deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
