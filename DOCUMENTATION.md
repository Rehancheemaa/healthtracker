# HealthTracker - Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Setup & Installation](#setup--installation)
5. [Configuration](#configuration)
6. [API Documentation](#api-documentation)
7. [Environment Variables](#environment-variables)
8. [Development Workflow](#development-workflow)
9. [Testing](#testing)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)
12. [Contributing](#contributing)
13. [License](#license)

## Project Overview
HealthTracker is a comprehensive health and vaccination tracking application that allows users to manage and monitor vaccination records, appointments, and health metrics.

## Tech Stack

### Frontend
- **Framework**: React 18
- **UI Library**: Material-UI (MUI) v7
- **State Management**: React Context API
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Date Handling**: date-fns
- **Icons**: Material Icons, Lucide Icons

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, bcryptjs
- **Email**: Nodemailer
- **Validation**: Validator

### Development Tools
- **Package Manager**: npm
- **Development Server**: Create React App (CRA)
- **API Testing**: Postman/Insomnia
- **Version Control**: Git

## Project Structure

```
healthtracker/
├── client/                  # Frontend React application
│   ├── public/              # Static files
│   └── src/                 # Source code
│       ├── assets/          # Images, fonts, etc.
│       ├── components/      # Reusable UI components
│       ├── context/         # React context providers
│       ├── pages/           # Page components
│       ├── services/        # API service functions
│       ├── App.tsx          # Main App component
│       └── index.tsx        # Entry point
│
└── server/                  # Backend Node.js application
    ├── config/             # Configuration files
    ├── controllers/        # Route controllers
    ├── middleware/         # Custom middleware
    ├── models/             # MongoDB models
    ├── routes/             # API routes
    └── server.js           # Server entry point
```

## Setup & Installation

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (comes with Node.js)
- MongoDB (local or cloud instance)

### Installation Steps
1. Clone the repository
2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```
3. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```
4. Set up environment variables (see [Environment Variables](#environment-variables))
5. Start the development servers (see [Development Workflow](#development-workflow))

## Configuration

### Server Configuration
Create a `.env` file in the `server` directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_email_password
```

### Client Configuration
The client is configured to proxy API requests to `http://localhost:5000` by default. Update this in `client/package.json` if needed:

```json
"proxy": "http://localhost:5000"
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Vaccinations
- `GET /api/vaccinations` - Get all vaccinations
- `POST /api/vaccinations` - Create new vaccination record
- `GET /api/vaccinations/:id` - Get vaccination by ID
- `PUT /api/vaccinations/:id` - Update vaccination
- `DELETE /api/vaccinations/:id` - Delete vaccination

(Add more API endpoints as needed)

## Development Workflow

### Running Locally
1. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```
2. Start the frontend development server:
   ```bash
   cd ../client
   npm start
   ```
3. Access the application at `http://localhost:3000`

### Available Scripts

#### Client
- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Create production build
- `npm run eject` - Eject from CRA (irreversible)

#### Server
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## Testing

### Client Tests
```bash
cd client
npm test
```

### Server Tests
(Add testing instructions when tests are implemented)

## Deployment

### Frontend
1. Build the production version:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `build` folder to your hosting service (Netlify, Vercel, etc.)

### Backend
1. Set production environment variables
2. Start the server:
   ```bash
   cd server
   npm start
   ```
3. Use PM2 for process management in production:
   ```bash
   npm install -g pm2
   pm2 start src/server.js --name "healthtracker-api"
   ```

## Troubleshooting

### Common Issues
1. **Connection Refused**
   - Ensure MongoDB is running
   - Check server logs for errors
   - Verify environment variables are set correctly

2. **Dependency Issues**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **CORS Errors**
   - Ensure the client is making requests to the correct server URL
   - Check CORS configuration in the server

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
[Specify your license here, e.g., MIT]

---
Last Updated: October 2025
