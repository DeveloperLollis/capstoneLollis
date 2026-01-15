# MERN Dream Vacation Application

## Prerequisites

- **Node.js** (v18 or later) and npm
- **MongoDB** (running locally on port 27017)
- **Git** (for cloning the repository)

## Quick Start

```bash
# Clone the repository
git clone <your-repository-url>
cd capstoneLollis

# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Install server dependencies
cd server && npm install && cd ..

# Make sure MongoDB is running locally on port 27017
# Start MongoDB (if not already running)

# Run both client and server concurrently
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080

## Developer Commands

### Install dependencies
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install

# Install server dependencies
cd server && npm install
```

### Package code for deployment
```bash
# Build React app for production
cd client && npm run build
```

### Run dev server - captures command line
```bash
# Run server directly (node server.js)
npm run dev
```

### Run client only
```bash
# Start React development server
npm run client
```

### Run server only
```bash
# Start server with nodemon (auto-restart on changes)
npm run server
```

### Start both client and server concurrently
```bash
# Run both server and client together
npm start
```

## Architecture Overview

```
capstoneLollis/
  ├── client/              # React frontend application
  │   ├── public/          # Static assets and HTML
  │   └── src/
  │       ├── components/  # React components
  │       │   ├── Navbar/  # Navigation component (Navbar.js)
  │       │   └── Pages/   # Page-level components
  │       │       ├── Cabin/         # Cabin vacation page (Cabin.js)
  │       │       ├── Europe/        # Europe vacation page (Europe.js)
  │       │       ├── Home/          # Home page (Home.js)
  │       │       ├── List/          # Vacation list page (List.js)
  │       │       ├── LoginForm/     # User login form (LoginForm.js)
  │       │       ├── PendingList/   # Pending vacations page (PendingList.js)
  │       │       ├── Photo/         # Photo gallery page (photo.js)
  │       │       ├── Skiing/        # Skiing vacation page (Skiing.js)
  │       │       ├── Vacation/      # Vacation details page (Vacations.js)
  │       │       └── Error/         # Error page (Error.js)
  │       ├── assets/      # Image assets (beach.jpg, cabin.jpg, Europe.jpg, etc.)
  │       ├── App.js       # Main React component with routing
  │       ├── App.css      # Main application styles
  │       └── index.js     # React entry point
  │
  ├── server/              # Express.js backend API
  │   ├── server.js        # Express server setup and routes
  │   ├── User.js          # Vacation model (List schema)
  │   └── LoginModel.js    # User login model (logins schema)
  │
  └── package.json         # Root package.json with concurrent scripts
```

## Key Implementation Patterns

### API Routes
Located in `server/server.js`

All API endpoints follow RESTful conventions:

**Vacation/Dream Endpoints:**
- **GET `/list`** - Fetch all vacation dreams
- **POST `/list`** - Create a new vacation dream
- **PUT `/list/:id`** - Update an existing vacation dream
- **DELETE `/list/:id`** - Delete a vacation dream

**User Login Endpoints:**
- **GET `/login`** - Fetch all user logins
- **POST `/login`** - Create a new user login

### Data Models

#### Vacation Model (`server/User.js`)
- Exports: `List` model (Mongoose schema)
- Fields:
  - `dream`: String - The vacation dream description
  - `isActive`: Boolean - Active status of the vacation

#### Login Model (`server/LoginModel.js`)
- Exports: `logins` model (Mongoose schema)
- Fields:
  - `username`: String (required) - User's username
  - `password`: String (required) - User's password

### Frontend Routing Pattern
Routing configured in `client/src/App.js`:

- **List Page** (`/list`) - Data table listing all available vacation dreams
- **Pending List Page** (`/pendingList`) - List of pending vacation dreams
- **Vacation Page** (`/vacation`) - Vacation details/creation page
- **Home Page** (`/`) - Landing page
- **Login Page** (`/login`) - User login/registration
- **Cabin Page** (`/cabin`) - Cabin vacation showcase
- **Skiing Page** (`/skiing`) - Skiing vacation showcase
- **Europe Page** (`/europe`) - Europe vacation showcase
- **Error Page** (`*`) - 404 error page

### Component Architecture

**Pages**: 
- Route-level components that handle data fetching and user interactions
- Located in `client/src/components/Pages/`
- Each page manages its own state and API calls via Axios

**Components**: 
- Reusable UI components (Navbar)
- Located in `client/src/components/`

### Data Fetching
- Uses Axios for HTTP requests to the backend API
- State management via React hooks (useState, useEffect)
- Redux Toolkit available for global state management

### Database Connection
MongoDB connection is configured in `server/server.js`:
- Database: `capstone`
- Connection String: `mongodb://127.0.0.1:27017/capstone`
- Uses Mongoose ODM for schema modeling
- Collections: `lists` (from List model) and `logins` (from logins model)

## Adding New Features

When adding a new feature:

1. **Add API Types**: Define data structure for new endpoints
2. **Add API Methods**: Extend `server/server.js` with new routes (GET, POST, PUT, DELETE)
3. **Create Models**: Add Mongoose schemas in `server/` if new data models are needed
4. **Create Pages**: Add page components in `client/src/components/Pages/`
5. **Add Routes**: Register routes in `client/src/App.js` using React Router
6. **State Management**: Use React hooks or Redux Toolkit for state management
7. **API Integration**: Use Axios to connect frontend to backend endpoints

## Technology Stack

### Frontend
- **React** 18.2.0 - UI library with Composition API
- **React Router DOM** 6.14.1 - Client-side routing
- **Redux Toolkit** 1.9.5 - State management
- **Axios** 1.4.0 - HTTP client for API calls
- **React Bootstrap** 2.8.0 - UI component library
- **Bootstrap** 5.3.0 - CSS framework
- **React Icons** 4.10.1 - Icon library
- **React Scripts** 5.0.1 - React development tooling

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **Mongoose** 6.2.10 - MongoDB object modeling
- **CORS** 2.8.5 - Cross-origin resource sharing
- **Body-parser** 1.20.2 - Request body parsing
- **Dotenv** 16.3.1 - Environment variable management

### Development Tools
- **Concurrently** 8.2.0 - Run multiple commands concurrently
- **Nodemon** 3.0.1 - Automatic server restarts during development

## Configuration

### Server Configuration
- **Port**: 8080 (configured in `server/server.js`)
- **Database**: MongoDB running on `127.0.0.1:27017`
- **Database Name**: `capstone`
- **Collections**: 
  - `lists` - Stores vacation dreams
  - `logins` - Stores user login credentials

### Frontend Configuration
- **Development Port**: 3000 (default React port)
- **API Base URL**: `http://localhost:8080` (configured in Axios calls)

### Environment Setup
The server uses environment variables via `dotenv`. Create a `.env` file in the `server/` directory if needed:

```env
PORT=8080
MONGODB_URI=mongodb://127.0.0.1:27017/capstone
```

## Features

### CRUD Operations
- ✅ **Create**: Add new vacation dreams via POST `/list` endpoint
- ✅ **Read**: View all vacation dreams via GET `/list` endpoint
- ✅ **Update**: Modify existing vacation dreams via PUT `/list/:id` endpoint
- ✅ **Delete**: Remove vacation dreams via DELETE `/list/:id` endpoint

### User Authentication
- User login/registration functionality via POST `/login` endpoint
- Login credentials stored in MongoDB `logins` collection
- Fetch all logins via GET `/login` endpoint

### Responsive Design
- Mobile-responsive layout using Bootstrap 5.3.0
- Optimized for various screen sizes
- Visual assets included in `client/src/assets/`

### Multiple Pages
- Home page (`/`)
- Vacation list page (`/list`)
- Pending list page (`/pendingList`)
- Vacation creation/details page (`/vacation`)
- Login page (`/login`)
- Theme pages (Cabin `/cabin`, Skiing `/skiing`, Europe `/europe`)
- Error page (`*` - catches all unmatched routes)

## Support

Please contact me via the links below if you have questions. Thank you!

- **GitHub**: [WLollis](https://github.com/WLollis/tech-doc)

## Contributors

- [Wendy Lollis](https://github.com/WLollis/tech-doc)

## Acknowledgements

Thanks to my teachers for all their support and encouragement throughout this whole year. Also a thanks to Developer Alexander who is our TA and has helped us with little jewels throughout our whole cohort. Thank you Mr. Miller and Ms. Harris for helping me with the bugs in this application for all your patience and encouraging words that has helped me get through this bootcamp. I couldn't ask for better teachers.
