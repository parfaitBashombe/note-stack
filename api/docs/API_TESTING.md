# NoteStack API - Endpoint Testing Guide

Complete guide to test all API endpoints with examples using cURL, Postman, and expected responses.

---

## Table of Contents
- [Getting Started](#getting-started)
- [Authentication Endpoints](#authentication-endpoints)
- [User Endpoints](#user-endpoints)
- [Category Endpoints](#category-endpoints)
- [Post Endpoints](#post-endpoints)
- [Testing Tools](#testing-tools)
- [Common HTTP Status Codes](#common-http-status-codes)

---

## Getting Started

### Prerequisites
1. ✅ Server running: `pnpm dev`
2. ✅ Database created with schema
3. ✅ `.env` configured

### Base URL
```
http://localhost:5000/api
```

### Tools You Can Use
- **cURL** (Terminal - built-in on Mac/Linux)
- **Postman** (GUI - download from postman.com)
- **Thunder Client** (VS Code extension)
- **HTTPie** (Terminal - prettier than cURL)

---

## Authentication Endpoints

### 1. Health Check

**Endpoint**: `GET /health`

**Description**: Check if the server is running.

**cURL**:
```bash
curl http://localhost:5000/health
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-02T14:46:22.000Z"
}
```

---

### 2. Register User

**Endpoint**: `POST /api/auth/register`

**Description**: Create a new user account. Default role is `user`.

**Headers**:
- `Content-Type: application/json`

**Request Body**:
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "Password123",
  "full_name": "John Doe"
}
```

**cURL**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "Password123",
    "full_name": "John Doe"
  }'
```

**Expected Response** (201 Created):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "full_name": "John Doe",
      "bio": null,
      "avatar_url": null,
      "created_at": "2025-12-02T14:46:22.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation Rules**:
- `username`: 3-50 characters, alphanumeric + underscore only
- `email`: Valid email format
- `password`: Min 8 characters, must contain uppercase, lowercase, and number
- `full_name`: Optional, max 100 characters

**Possible Errors**:
- **400 Bad Request**: Validation failed (weak password, invalid email, etc.)
- **400 Bad Request**: Email already registered
- **400 Bad Request**: Username already taken

---

### 3. Login User

**Endpoint**: `POST /api/auth/login`

**Description**: Login with email and password.

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

**cURL**:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "full_name": "John Doe",
      "bio": null,
      "avatar_url": null,
      "created_at": "2025-12-02T14:46:22.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Possible Errors**:
- **401 Unauthorized**: Invalid email or password
- **400 Bad Request**: Validation failed (invalid email format)

---

### 4. Get Current User

**Endpoint**: `GET /api/auth/me`

**Description**: Get currently authenticated user's information.

**Headers**:
- `Authorization: Bearer <your_token>`

**cURL**:
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user",
    "full_name": "John Doe",
    "bio": null,
    "avatar_url": null,
    "created_at": "2025-12-02T14:46:22.000Z"
  }
}
```

**Possible Errors**:
- **401 Unauthorized**: No token provided
- **401 Unauthorized**: Invalid token
- **401 Unauthorized**: Token expired

---

### 5. Refresh Token

**Endpoint**: `POST /api/auth/refresh`

**Description**: Get new access and refresh tokens.

**Headers**:
- `Authorization: Bearer <your_refresh_token>`

**cURL**:
```bash
curl -X POST http://localhost:5000/api/auth/refresh \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## User Endpoints

### 6. Get User by ID

**Endpoint**: `GET /api/users/:id`

**Description**: Get any user's public profile by their ID.

**Access**: Public (no authentication required)

**cURL**:
```bash
curl http://localhost:5000/api/users/550e8400-e29b-41d4-a716-446655440000
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "full_name": "John Doe",
      "bio": "Software developer and writer",
      "avatar_url": "https://example.com/avatar.jpg",
      "created_at": "2025-12-02T14:46:22.000Z"
    },
    "stats": {
      "post_count": 5,
      "follower_count": 42,
      "following_count": 15
    }
  }
}
```

**Possible Errors**:
- **404 Not Found**: User not found

---

### 7. Get User by Username

**Endpoint**: `GET /api/users/u/:username`

**Description**: Get user profile by username.

**Access**: Public

**cURL**:
```bash
curl http://localhost:5000/api/users/u/johndoe
```

**Expected Response**: Same as "Get User by ID"

---

### 8. Update User Profile

**Endpoint**: `PUT /api/users/:id`

**Description**: Update your own profile (only allowed for your own account).

**Access**: Private (must be authenticated)

**Headers**:
- `Authorization: Bearer <your_token>`
- `Content-Type: application/json`

**Request Body** (all fields optional):
```json
{
  "full_name": "John M. Doe",
  "bio": "Software developer passionate about TypeScript and Node.js",
  "avatar_url": "https://example.com/new-avatar.jpg"
}
```

**cURL**:
```bash
curl -X PUT http://localhost:5000/api/users/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "John M. Doe",
    "bio": "Software developer passionate about TypeScript and Node.js"
  }'
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user",
    "full_name": "John M. Doe",
    "bio": "Software developer passionate about TypeScript and Node.js",
    "avatar_url": "https://example.com/new-avatar.jpg",
    "created_at": "2025-12-02T14:46:22.000Z"
  }
}
```

**Possible Errors**:
- **401 Unauthorized**: Not authenticated
- **403 Forbidden**: Trying to update someone else's profile
- **400 Bad Request**: Validation failed (bio too long, invalid URL, etc.)

---

### 9. Change User Role

**Endpoint**: `PUT /api/users/:id/role`

**Description**: Change a user's role (admin/manager only).

**Access**: Manager or Admin only

**Headers**:
- `Authorization: Bearer <admin_or_manager_token>`
- `Content-Type: application/json`

**Request Body**:
```json
{
  "role": "writer"
}
```

**Valid Roles**: `user`, `writer`, `manager`, `admin`

**cURL**:
```bash
curl -X PUT http://localhost:5000/api/users/550e8400-e29b-41d4-a716-446655440000/role \
  -H "Authorization: Bearer <admin_token>" \
  -H "Content-Type: application/json" \
  -d '{"role": "writer"}'
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "message": "User role updated to writer",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "writer",
    "full_name": "John Doe",
    "bio": null,
    "avatar_url": null,
    "created_at": "2025-12-02T14:46:22.000Z"
  }
}
```

**Permission Rules**:
- **Managers** can promote to: `user`, `writer`
- **Managers** CANNOT promote to: `manager`, `admin`
- **Managers** CANNOT demote other managers/admins
- **Admins** can promote/demote anyone to any role

**Possible Errors**:
- **401 Unauthorized**: Not authenticated
- **403 Forbidden**: Not a manager or admin
- **403 Forbidden**: Manager trying to promote to manager/admin
- **400 Bad Request**: Invalid role
- **404 Not Found**: User not found

---

### 10. Get All Users

**Endpoint**: `GET /api/users`

**Description**: Get paginated list of all users (manager/admin only).

**Access**: Manager or Admin only

**Query Parameters**:
- `page` (optional, default: 1): Page number
- `limit` (optional, default: 20): Users per page

**Headers**:
- `Authorization: Bearer <manager_or_admin_token>`

**cURL**:
```bash
# Get first page (20 users)
curl http://localhost:5000/api/users \
  -H "Authorization: Bearer <admin_token>"

# Get page 2 with 50 users per page
curl "http://localhost:5000/api/users?page=2&limit=50" \
  -H "Authorization: Bearer <admin_token>"
```

**Expected Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "username": "johndoe",
        "email": "john@example.com",
        "role": "writer",
        "full_name": "John Doe",
        "bio": null,
        "avatar_url": null,
        "created_at": "2025-12-02T14:46:22.000Z"
      },
      {
        "id": "660e8400-e29b-41d4-a716-446655440001",
        "username": "janedoe",
        "email": "jane@example.com",
        "role": "user",
        "full_name": "Jane Doe",
        "bio": "Content creator",
        "avatar_url": "https://example.com/jane.jpg",
        "created_at": "2025-12-02T15:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 42,
      "totalPages": 3
    }
  }
}
```

**Possible Errors**:
- **401 Unauthorized**: Not authenticated
- **403 Forbidden**: Not a manager or admin

---

---

## Post Endpoints

> [!NOTE]
> For detailed documentation on Post endpoints, please refer to [posts.md](./posts.md).

### 11. List Published Posts

**Endpoint**: `GET /api/posts`

**Description**: Get a list of all published posts.

**cURL**:
```bash
curl http://localhost:5000/api/posts
```

---

## Testing Tools

### Using cURL (Terminal)

**Set token as environment variable** (makes it easier):
```bash
export TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Now you can use it like this:
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

**Pretty print JSON** (requires jq):
```bash
curl http://localhost:5000/api/users/u/johndoe | jq
```

---

### Using Postman

1. **Create a new request**
2. **Set request type**: GET/POST/PUT
3. **Enter URL**: `http://localhost:5000/api/auth/login`
4. **Add Headers**: 
   - Key: `Content-Type`, Value: `application/json`
   - Key: `Authorization`, Value: `Bearer <token>` (for protected routes)
5. **Add Body** (for POST/PUT):
   - Select "raw"
   - Select "JSON"
   - Paste JSON data
6. **Click Send**

**Tip**: Save your token as an environment variable in Postman:
- Create an environment
- Add variable: `token` = `<your_token>`
- Use in headers: `Bearer {{token}}`

---

### Using HTTPie (Prettier cURL)

```bash
# Install HTTPie
brew install httpie

# Register user
http POST localhost:5000/api/auth/register \
  username=johndoe \
  email=john@example.com \
  password=Password123 \
  full_name="John Doe"

# Login
http POST localhost:5000/api/auth/login \
  email=john@example.com \
  password=Password123

# Get user with auth
http GET localhost:5000/api/auth/me \
  Authorization:"Bearer <token>"
```

---

## Complete Testing Workflow

### Step 1: Register a New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test1234",
    "full_name": "Test User"
  }'
```

**Copy the `token` from the response**

### Step 2: Set Token Variable
```bash
export TOKEN="<paste_token_here>"
```

### Step 3: Get Current User
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

### Step 4: Update Profile
```bash
curl -X PUT http://localhost:5000/api/users/<your_user_id> \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bio": "This is my test bio",
    "full_name": "Updated Test User"
  }'
```

### Step 5: Get User by Username
```bash
curl http://localhost:5000/api/users/u/testuser
```

---

## Common HTTP Status Codes

| Code | Meaning | Common Causes |
|------|---------|---------------|
| **200** | OK | Request successful |
| **201** | Created | Resource created (e.g., user registered) |
| **400** | Bad Request | Validation failed, missing fields |
| **401** | Unauthorized | Not logged in, invalid/expired token |
| **403** | Forbidden | Logged in but insufficient permissions |
| **404** | Not Found | Resource doesn't exist |
| **429** | Too Many Requests | Rate limit exceeded (100 req/15min) |
| **500** | Internal Server Error | Server error (check logs) |

---

## Error Response Format

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message here",
  "details": [
    {
      "field": "email",
      "message": "Must be a valid email address"
    }
  ]
}
```

---

## Rate Limiting

**Limit**: 100 requests per 15 minutes per IP

**Response when exceeded** (429 Too Many Requests):
```json
{
  "success": false,
  "error": "Too many requests from this IP, please try again later."
}
```

---

## Need Help?

- Check server logs in your terminal running `pnpm dev`
- Verify database is running in MAMP
- Check `.env` configuration
- Ensure JWT_SECRET is set

---

**Happy Testing! 🚀**
