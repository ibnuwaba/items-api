# Items API

A REST API built with **Node.js, Express 5, and TypeScript** for managing items.

## Features

- CRUD operations for items.
- JSON request and response handling.
- Request logging and unique request IDs.
- Centralized error handling.
- 404 handling for unknown routes.
- Graceful server shutdown.

## Technologies

- Node.js
- Express 5
- TypeScript
- pnpm

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Create a `.env` file:

```env
PORT=3000
```

### 3. Start development server

```bash
pnpm dev
```

### 4. Build the project

```bash
pnpm build
```

### 5. Start production server

```bash
pnpm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/items` | Get all items |
| GET | `/items/:id` | Get one item |
| POST | `/items` | Create an item |
| PUT | `/items/:id` | Replace an item |
| PATCH | `/items/:id` | Partially update an item |
| DELETE | `/items/:id` | Delete an item |

## Item Structure

```json
{
  "id": 1,
  "title": "Learn Express",
  "done": false
}
```

## Data Storage

Items are currently stored in an in-memory JavaScript Map. Data resets whenever the server restarts.

## License

ISC