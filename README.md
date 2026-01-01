# PrintKe Admin Dashboard

A modern, responsive admin dashboard for managing the PrintKe delivery platform built with React, TypeScript, and Vite.

## Features

- **Authentication**: Secure login system with JWT token management
- **Dashboard**: Real-time statistics, charts, and recent orders overview
- **Orders Management**:
  - List all orders with filtering and search
  - View detailed order information
  - Update order status
- **Drivers Management**:
  - Add, edit, and delete drivers
  - View driver statistics and ratings
  - Monitor driver status
- **Live Tracking**:
  - Real-time delivery tracking with interactive map
  - WebSocket integration for live updates
  - Visual representation of all active deliveries
- **Settings**:
  - Profile management
  - API configuration
  - Notification preferences

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **TanStack React Query** - Server state management
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Leaflet** - Interactive maps
- **Recharts** - Data visualization

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd printke-admin
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## API Configuration

The application connects to the PrintKe API at `http://192.168.0.71:8000`

### API Endpoints

- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/orders` - List orders
- `GET /api/admin/orders/:id` - Get order details
- `PATCH /api/admin/orders/:id` - Update order status
- `GET /api/admin/drivers` - List drivers
- `POST /api/admin/drivers` - Create driver
- `PUT /api/admin/drivers/:id` - Update driver
- `DELETE /api/admin/drivers/:id` - Delete driver
- `WS /ws/deliveries` - Real-time delivery updates

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Layout.tsx
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   ├── ProtectedRoute.tsx
│   └── StatCard.tsx
├── context/          # React context providers
│   └── AuthContext.tsx
├── hooks/            # Custom React hooks
│   └── useWebSocket.ts
├── pages/            # Page components
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Orders.tsx
│   ├── OrderDetail.tsx
│   ├── Drivers.tsx
│   ├── LiveTracking.tsx
│   └── Settings.tsx
├── services/         # API services
│   └── api.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── App.tsx           # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles
```

## Features Overview

### Authentication
- JWT-based authentication
- Protected routes
- Automatic token management
- Redirect to login on unauthorized access

### Dashboard
- Key metrics display (orders, deliveries, drivers, revenue)
- Trend indicators
- Weekly orders bar chart
- Revenue trend line chart
- Recent orders table

### Orders Management
- Comprehensive order listing
- Search by customer name or phone
- Filter by order status
- Pagination support
- Detailed order view with full information
- Order status updates

### Drivers Management
- Driver CRUD operations
- Modal-based add/edit forms
- Driver status management
- Performance metrics (deliveries, ratings)
- Vehicle information tracking

### Live Tracking
- Interactive Leaflet map
- Real-time WebSocket updates
- Visual markers for active deliveries
- Connection status indicator
- Active deliveries summary
- Detailed delivery information in popups

### Settings
- Profile management
- API configuration
- Notification preferences
- Toggle-based settings

## Development

### Running Tests
```bash
npm run test
```

### Linting
```bash
npm run lint
```

## License

MIT

## Support

For support, please contact the PrintKe development team.
