# User Management Testing Guide

Test user profile management, role changes, and user listing endpoints.

## Base URL
```
http://localhost:5000/api/users
```

## Authentication Required
All endpoints except getting user by ID or username require authentication.

**Headers:**
```
Authorization: Bearer <access_token>
```

## 1. List All Users

**Endpoint:** `GET /`

**Description:** Get all users (Manager/Admin only)

**Required Role:** Manager or Admin

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-1",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "full_name": "John Doe",
      "bio": "Software developer",
      "avatar_url": "https://example.com/avatar.jpg",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    {
      "id": "uuid-2",
      "username": "janedoe",
      "email": "jane@example.com",
      "role": "writer",
      "full_name": "Jane Doe",
      "bio": null,
      "avatar_url": null,
      "created_at": "2024-01-02T00:00:00.000Z"
    }
  ]
}
```

**Error Response (403 - Forbidden):**
```json
{
  "success": false,
  "error": "Access denied. Manager role required."
}
```

## 2. Get User by ID

**Endpoint:** `GET /:id`

**Description:** Get user profile by UUID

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
      "bio": "Software developer",
      "avatar_url": "https://example.com/avatar.jpg",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "stats": {
      "post_count": 5,
      "follower_count": 12,
      "following_count": 8
    }
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "User not found"
}
```

## 3. Get User by Username

**Endpoint:** `GET /users/:username`

**Description:** Get user profile by username

**Example:** `GET /users/johndoe`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid-here",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "writer",
      "full_name": "John Doe",
      "bio": "Software developer and tech blogger",
      "avatar_url": "https://example.com/avatar.jpg",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "stats": {
      "post_count": 15,
      "follower_count": 150,
      "following_count": 30
    }
  }
}
```

## 4. Update User Profile

**Endpoint:** `PUT /:id`

**Description:** Update user's own profile

**Authorization:** User can only update their own profile

**Request Body:**
```json
{
  "full_name": "John Updated Doe",
  "bio": "Senior software developer with 10 years experience",
  "avatar_url": "https://example.com/new-avatar.jpg"
}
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
    "full_name": "John Updated Doe",
    "bio": "Senior software developer with 10 years experience",
    "avatar_url": "https://example.com/new-avatar.jpg",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (403 - Not Owner):**
```json
{
  "success": false,
  "error": "You can only update your own profile"
}
```

## 5. Change User Role

**Endpoint:** `PUT /:id/role`

**Description:** Change a user's role (Manager/Admin only)

**Required Role:** Manager or Admin

**Request Body:**
```json
{
  "role": "writer"
}
```

**Valid Roles:**
- `user`
- `writer`
- `manager`
- `admin`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "writer",
    "full_name": "John Doe",
    "bio": "Software developer",
    "avatar_url": "https://example.com/avatar.jpg",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (400 - Invalid Role):**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "body.role",
      "message": "Invalid role"
    }
  ]
}
```

## Testing Scenarios

### Profile Management
1. Login as a user
2. Get your own profile via `/me` from auth
3. Update your profile with new bio and full name
4. Verify changes by getting your profile again

### User Discovery
1. Get a user by their UUID
2. Get a user by their username
3. Verify stats are included (posts, followers, following)

### Role Management (Manager/Admin)
1. Login as Manager or Admin
2. List all users
3. Change a user's role from `user` to `writer`
4. Verify role change

### Permission Testing
1. Try to list users as a regular user (should fail)
2. Try to update another user's profile (should fail)
3. Try to change roles as a regular user (should fail)

## Notes

- Only the profile owner can update their profile
- Role changes require Manager or Admin privileges
- User stats include post count, follower count, and following count
- Profile updates are partial (only send fields you want to change)
