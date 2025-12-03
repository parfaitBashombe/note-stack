# Authentication Testing Guide

Test the authentication endpoints for user registration, login, and token management.

## Base URL
```
http://localhost:5000/api/auth
```

## 1. User Registration

**Endpoint:** `POST /register`

**Description:** Create a new user account

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "full_name": "John Doe"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-here",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "full_name": "John Doe",
      "bio": null,
      "avatar_url": null,
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "accessToken": "jwt-token-here",
    "refreshToken": "refresh-token-here"
  }
}
```

**Error Response (409 - Duplicate Email):**
```json
{
  "success": false,
  "error": "Email already exists"
}
```

**Error Response (400 - Validation):**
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

## 2. User Login

**Endpoint:** `POST /login`

**Description:** Authenticate and receive tokens

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-here",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "full_name": "John Doe",
      "bio": null,
      "avatar_url": null,
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "accessToken": "jwt-token-here",
    "refreshToken": "refresh-token-here"
  }
}
```

**Error Response (401 - Invalid Credentials):**
```json
{
  "success": false,
  "error": "Invalid email or password"
}
```

## 3. Get Current User

**Endpoint:** `GET /me`

**Description:** Get authenticated user's information

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user",
    "full_name": "John Doe",
    "bio": null,
    "avatar_url": null,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (401 - Unauthorized):**
```json
{
  "success": false,
  "error": "Unauthorized"
}
```

## 4. Refresh Access Token

**Endpoint:** `POST /refresh`

**Description:** Get a new access token using refresh token

**Headers:**
```
Authorization: Bearer <refresh_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "accessToken": "new-jwt-token-here",
    "refreshToken": "new-refresh-token-here"
  }
}
```

**Error Response (401 - Invalid Token):**
```json
{
  "success": false,
  "error": "Invalid refresh token"
}
```

## Testing Scenarios

### Valid Registration Flow
1. Register a new user with valid data
2. Verify you receive access and refresh tokens
3. Use the access token to call `/me` endpoint
4. Confirm user data is returned correctly

### Login Flow
1. Login with registered credentials
2. Verify tokens are received
3. Test token usage on protected endpoints

### Token Refresh Flow
1. Wait for access token to expire (or test with expired token)
2. Use refresh token to get new access token
3. Verify new tokens work correctly

### Error Cases
1. Try registering with duplicate email
2. Try login with wrong password
3. Try accessing protected route without token
4. Try using an invalid or expired token

## Notes

- Access tokens expire in 15 minutes by default
- Refresh tokens expire in 7 days by default
- Passwords must be at least 8 characters with uppercase, lowercase, and numbers
- Usernames must be 3-50 characters and alphanumeric with underscores only
