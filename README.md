
# Algorithm Visualizer

An interactive web application for visualizing and comparing different algorithms. This full-stack application allows users to see how algorithms work step-by-step with real-time animations and performance comparisons.

## Features

- 🔐 **User Authentication** - Secure login and registration system with JWT authentication
- 📊 **Algorithm Visualization** - Real-time animated visualization of algorithm execution
- 🔄 **Algorithm Comparison** - Compare performance and behavior of different algorithms side-by-side
- 📈 **Performance Metrics** - Track execution time, memory usage, and other key metrics
- 🎨 **Interactive UI** - Clean, responsive interface built with React and Tailwind CSS
- 💾 **Data Persistence** - MongoDB database for storing user data and saved sessions

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose for data persistence
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

### Frontend
- **React 18** for UI components
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for styling
- **Chart.js** for data visualization
- **React Router** for navigation
- **Axios** for API calls

## Project Structure

```
Algo Visualizer/
├── backend/
│   ├── server.js                 # Express server entry point
│   ├── package.json
│   ├── algorithms/               # Algorithm implementations
│   │   ├── dp.js                # Dynamic programming algorithms
│   │   └── greedy.js            # Greedy algorithms
│   ├── controllers/              # Request handlers
│   │   ├── algorithmController.js
│   │   └── authController.js
│   ├── models/                   # Database models
│   │   └── User.js
│   └── routes/                   # API routes
│       ├── algorithmRoutes.js
│       └── authRoutes.js
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── src/
│   │   ├── main.jsx              # React entry point
│   │   ├── App.jsx               # Main app component
│   │   ├── index.css
│   │   ├── components/           # Reusable components
│   │   │   ├── Visualizer.jsx
│   │   │   ├── InputPanel.jsx
│   │   │   └── ExplanationPanel.jsx
│   │   ├── context/              # React context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/                # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── VisualizerPage.jsx
│   │   │   └── ComparisonPage.jsx
│   │   └── services/
│   │       └── api.js            # API client
│
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas connection string)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is in use)

## Usage

### Running the Application

1. **Start the backend server** from the `backend` directory:
```bash
npm run dev
```

2. **In a new terminal, start the frontend** from the `frontend` directory:
```bash
npm run dev
```

3. **Open your browser** and navigate to `http://localhost:5173`

### User Workflow

1. **Register/Login** - Create a new account or log in with existing credentials
2. **Select Algorithm** - Choose an algorithm to visualize (DP or Greedy algorithms)
3. **Input Parameters** - Provide input values and configuration options
4. **Visualize** - Watch the step-by-step execution with animations
5. **Compare** - View performance metrics and compare different algorithms
6. **Learn** - Read detailed explanations of each algorithm step

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

The frontend build will be optimized and ready for deployment.

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/user` - Get current user (requires auth)

### Algorithm Routes
- `POST /api/algorithms/execute` - Execute an algorithm with given parameters
- `GET /api/algorithms/compare` - Compare multiple algorithms
- `GET /api/algorithms/list` - Get list of available algorithms

## Configuration

### Environment Variables

**Backend (.env)**
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation
- `PORT` - Server port (default: 5000)

**Frontend**
- API base URL is configured in `src/services/api.js`

## Development

### Running with Hot Reload
Both frontend and backend support hot-reload during development:
- Frontend: Changes automatically reload in the browser
- Backend: Nodemon watches for file changes and restarts the server

### Code Quality
```bash
# Frontend linting
cd frontend
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue in the repository or contact the development team.

## Acknowledgments

- Algorithm implementations based on classic CS textbooks
- Visualization techniques inspired by popular algorithm visualizers
- UI design using Tailwind CSS and modern React patterns


