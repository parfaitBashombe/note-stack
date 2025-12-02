# Blog Platform API

TypeScript + Express + MySQL backend for blog platform with role-based access control.

## Quick Start

```bash
# Install dependencies
pnpm install

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Set up database
mysql -u root -p < database/schema.sql

# Run development server
pnpm dev
```

## Available Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Compile TypeScript to JavaScript
- `pnpm start` - Run compiled production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier

## Project Structure

```
src/
├── config/        # Configuration (database, etc.)
├── controllers/   # Business logic
├── middleware/    # Auth, validation, error handling
├── models/        # Database operations
├── routes/        # API endpoints
├── types/         # TypeScript definitions
├── utils/         # Helper functions
└── server.ts      # App entry point
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh token

### Users
- `GET /api/users` - Get all users (Manager/Admin)
- `GET /api/users/u/:username` - Get user by username
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update profile (own)
- `PUT /api/users/:id/role` - Change user role (Manager/Admin)

## Environment Variables

See `.env.example` for all available variables.

**Required**:
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `JWT_SECRET` (use a strong random string in production)

**Optional**:
- `PORT` (default: 5000)
- `CORS_ORIGIN` (default: http://localhost:3000)

## Security Features

✅ JWT authentication with token expiration  
✅ bcrypt password hashing (12 rounds)  
✅ CORS with origin whitelist  
✅ Rate limiting (100 req/15min)  
✅ Helmet security headers  
✅ Input validation with express-validator  
✅ UUID primary keys (prevents enumeration)

## Tech Stack

- **Node.js** + **TypeScript**
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing

## Documentation

For detailed documentation, see `BACKEND_DOCUMENTATION.md` in the artifacts folder.

## License

MIT
