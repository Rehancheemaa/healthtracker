# HealthGuard Vaccination Tracker

A comprehensive vaccination tracking system for children and pets, providing reminders, certificates, and health records management.

## Features

- 👤 User authentication and authorization
- 👶 Child and pet profile management
- 💉 Vaccination schedule tracking
- 🔔 Automatic reminders for upcoming vaccinations
- 📄 Digital vaccination certificates
- 📱 Responsive design for all devices

## Tech Stack

### Frontend
- React with TypeScript
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling
- Axios for API requests

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Nodemailer for email notifications

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn
- MongoDB Atlas or local MongoDB instance

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/healthguard-vaccination-tracker.git
cd healthguard-vaccination-tracker
```

2. Install server dependencies
```bash
cd server
npm install
```

3. Install client dependencies
```bash
cd ../client
npm install
```

4. Set up environment variables
Create a `.env` file in the server directory with the following variables:
```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

5. Start the development servers

In the server directory:
```bash
npm run dev
```

In the client directory:
```bash
npm start
```

## Project Structure

```
HealthGuard_Vaccination_Tracker/
├── client/          # React frontend
├── server/          # Node.js backend
├── database/        # Local database files
├── certificates/    # Generated certificates
└── docs/            # Documentation
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
