# Note Stack API

The backend service powering the Note Stack blogging platform's content management, user authentication, and moderation workflows.

## What This API Does

This RESTful API handles all core platform operations:

**User Management** - Secure authentication, profile management, and role-based access control that enables the platform's graduated permission system.

**Content Organization** - Category creation and management that helps readers discover content and writers organize their posts effectively.

**Quality Control** - Post submission and approval workflows that maintain content standards while providing writers with constructive feedback.

**Community Building** - Social features including follows, likes, and comments that foster engagement between writers and readers.

**Transparency** - Writer application system with clear approval processes and reasoning, building trust within the community.

## Quick Start

### Prerequisites

You'll need Node.js 18+, pnpm, and MySQL 8.0+ installed.

### Setup

1. Install dependencies:
```bash
pnpm install
```

2. Configure your environment:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials and JWT secrets.

3. Set up the database:
```bash
mysql -u root -p < database/schema.sql
```

4. Start the server:
```bash
pnpm dev
```

The API runs at `http://localhost:5000`.

## API Capabilities

### Authentication & Security
- User registration and login with JWT tokens
- Refresh token mechanism for persistent sessions
- Role-based authorization for protected endpoints
- Rate limiting and security headers for protection

### User Operations
- Profile creation and updates
- Role management and elevation
- User statistics and discovery
- Follow relationships

### Content Management
- Category creation with custom branding
- Post submission and approval workflow
- Content moderation with feedback
- Draft and published state management

### Social Interactions
- Comment threads with nesting support
- Post likes and reactions
- User following system
- Activity notifications

## Key Endpoints

**Authentication**
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Authenticate user
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/refresh` - Renew access token

**Users**
- `GET /api/users` - List all users (requires Manager role)
- `GET /api/users/:id` - Get user details
- `GET /api/users/users/:username` - Find by username
- `PUT /api/users/:id` - Update profile
- `PUT /api/users/:id/role` - Change user role (requires Manager role)

**Categories**
- `GET /api/categories` - List all categories
- `GET /api/categories/:slug` - Get category by slug
- `POST /api/categories` - Create category (requires Manager role)
- `PUT /api/categories/:id` - Update category (requires Manager role)
- `DELETE /api/categories/:id` - Delete category (requires Manager role)

For detailed request/response examples, see [docs/API_TESTING.md](./docs/API_TESTING.md).

## Authentication

The API uses JWT tokens for secure authentication:

1. Register or login to receive an access token and refresh token
2. Include the access token in requests: `Authorization: Bearer <token>`
3. When the access token expires, use the refresh token to get a new one

Access tokens are short-lived (15 minutes) for security. Refresh tokens last 7 days.

## Data Validation

All incoming requests are validated using Zod schemas. Invalid requests receive detailed error messages explaining what needs to be corrected:

```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "body.email",
      "message": "Must be a valid email address"
    }
  ]
}
```

## Database Schema

The API uses MySQL with tables for users, posts, categories, comments, likes, follows, writer requests, notifications, and newsletter subscriptions. 

See [database/schema.sql](./database/schema.sql) for the complete schema.

## Development

**Available Commands**
- `pnpm dev` - Start development server with auto-reload
- `pnpm build` - Build for production
- `pnpm start` - Run production build
- `pnpm lint` - Check code quality
- `pnpm format` - Format code

**Code Organization**

The codebase uses a modular structure grouped by feature:
- Controllers handle request/response logic
- Models manage database operations
- Validators define request schemas with Zod
- Middleware handles authentication, validation, and error handling
- Routes define API endpoints

**Path Aliases**

Import using clean aliases:
```typescript
import { User } from '@/types';
import { authenticate } from '@/middleware/auth';
```

## Testing

Refer to [docs/API_TESTING.md](./docs/API_TESTING.md) for comprehensive testing guides using tools like Postman or curl.

## Deployment

**Production Checklist**
- Set `NODE_ENV=production`
- Use strong, unique JWT secrets
- Configure proper CORS origins
- Set up database backups
- Use a process manager (PM2)
- Configure reverse proxy with HTTPS
- Set appropriate rate limits

**Build Process**
```bash
pnpm install --production
pnpm build
pnpm start
```

## Environment Variables

Required configuration:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=note_stack

# JWT
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Security
BCRYPT_ROUNDS=12
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

See `.env.example` for the complete template.

## Contributing

Contributions are welcome! Please follow the commit convention:
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation
- `refactor:` - Code improvements
- `test:` - Tests
- `chore:` - Maintenance

## License

MIT License - see the [LICENSE](../LICENSE) file for details.

## Repository

**GitHub**: [https://github.com/parfaitBashombe/note-stack](https://github.com/parfaitBashombe/note-stack)
