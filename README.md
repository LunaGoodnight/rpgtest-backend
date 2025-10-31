# Muffin Backend

Node.js + Express + TypeScript backend for the Muffin virtual space application.

## Tech Stack

- Node.js
- Express
- TypeScript
- Socket.io (WebSocket)
- MongoDB with Mongoose
- JWT (authentication)
- bcryptjs (password hashing)

## Getting Started

### Install dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm start
```

## Environment Variables

Create a `.env` file:

```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/muffin
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Avatar
- `GET /api/avatar` - Get user avatar (requires auth)
- `PUT /api/avatar` - Update avatar (requires auth)

### Health Check
- `GET /health` - Server health check

## WebSocket Events

### Client -> Server
- `player:join` - Join the game with player data
- `player:move` - Update player position
- `chat:message` - Send chat message

### Server -> Client
- `players:list` - List of all online players (sent on join)
- `player:joined` - Broadcast when new player joins
- `player:moved` - Broadcast when player moves
- `player:left` - Broadcast when player disconnects
- `chat:message` - Broadcast chat messages

## Project Structure

```
src/
├── models/         # MongoDB models (User)
├── routes/         # Express routes (auth, avatar)
├── controllers/    # Route controllers
├── middleware/     # Auth middleware
├── socket/         # Socket.io event handlers
├── types/          # TypeScript type definitions
└── index.ts        # Main server entry point
```

## Database Schema

### User Model
```typescript
{
  username: string;
  email: string;
  password: string; // hashed
  avatar: {
    skinColor: string;
    hairStyle: string;
    hairColor: string;
    topClothing: string;
    bottomClothing: string;
    shoes: string;
    accessories: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}
```
