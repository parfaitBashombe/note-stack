# Post Management Testing Guide

> [!IMPORTANT]
> The Post Management API endpoints are currently **under development**. This guide outlines the planned endpoints and expected behavior.

Test post creation, listing, updating, and deletion endpoints.

## Base URL
```
http://localhost:5000/api/posts
```

## Public vs Protected Endpoints

**Public:** List published posts, Get post by slug  
**Protected (Writer/Manager/Admin):** Create, Update, Delete posts, Manage drafts

## 1. List All Posts

**Endpoint:** `GET /`

**Description:** Get all published posts (public) with pagination and filtering.

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Posts per page (default: 10)
- `category`: Filter by category slug
- `author`: Filter by author username
- `search`: Search in title and content

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "uuid-1",
        "title": "Getting Started with Node.js",
        "slug": "getting-started-with-nodejs",
        "excerpt": "A comprehensive guide to Node.js...",
        "cover_image_url": "https://example.com/image.jpg",
        "author": {
          "id": "user-uuid",
          "username": "johndoe",
          "full_name": "John Doe",
          "avatar_url": "https://example.com/avatar.jpg"
        },
        "categories": [
          {
            "id": "cat-uuid",
            "name": "Technology",
            "slug": "technology",
            "color": "#3B82F6"
          }
        ],
        "published_at": "2024-01-01T00:00:00.000Z",
        "view_count": 150
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 45,
      "totalPages": 5
    }
  }
}
```

## 2. Get Post by Slug

**Endpoint:** `GET /:slug`

**Description:** Get a single published post by its slug (public).

**Example:** `GET /getting-started-with-nodejs`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-1",
    "title": "Getting Started with Node.js",
    "slug": "getting-started-with-nodejs",
    "content": "# Full markdown content...",
    "excerpt": "A comprehensive guide to Node.js...",
    "cover_image_url": "https://example.com/image.jpg",
    "status": "published",
    "author": {
      "id": "user-uuid",
      "username": "johndoe",
      "full_name": "John Doe",
      "bio": "Software Engineer",
      "avatar_url": "https://example.com/avatar.jpg"
    },
    "categories": [
      {
        "id": "cat-uuid",
        "name": "Technology",
        "slug": "technology",
        "color": "#3B82F6"
      }
    ],
    "published_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-02T00:00:00.000Z",
    "view_count": 151
  }
}
```

## 3. Create Post

**Endpoint:** `POST /`

**Description:** Create a new post (Writer/Manager/Admin only).

**Required Role:** Writer, Manager, or Admin

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "title": "My New Article",
  "content": "# Content here...",
  "excerpt": "Short summary...",
  "cover_image_url": "https://example.com/image.jpg",
  "category_ids": ["cat-uuid-1", "cat-uuid-2"],
  "status": "draft"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "id": "new-uuid",
    "title": "My New Article",
    "slug": "my-new-article",
    "status": "draft",
    "created_at": "2024-01-03T00:00:00.000Z"
  }
}
```

## 4. Update Post

**Endpoint:** `PUT /:id`

**Description:** Update an existing post.

**Permissions:**
- **Writer:** Can update their own posts
- **Manager/Admin:** Can update any post

**Request Body (all fields optional):**
```json
{
  "title": "Updated Title",
  "content": "Updated content...",
  "status": "published"
}
```

## 5. Delete Post

**Endpoint:** `DELETE /:id`

**Description:** Delete a post.

**Permissions:**
- **Writer:** Can delete their own posts
- **Manager/Admin:** Can delete any post

## 6. Manage Post Status (Workflow)

**Endpoint:** `PATCH /:id/status`

**Description:** Change post status (e.g., approve/reject).

**Request Body:**
```json
{
  "status": "published",
  "rejection_reason": null
}
```

**Workflow Rules:**
- Writers submit posts as `pending_approval`
- Managers/Admins review and change to `published` or `rejected`
- If `rejected`, `rejection_reason` is required

## Testing Scenarios (Planned)

### Public Access
1. List posts (should only show published)
2. Get post by slug (should only show published)

### Writer Workflow
1. Create a draft post
2. Update the draft
3. Submit for approval (`pending_approval`)
4. Verify cannot edit after submission (unless rejected)

### Manager/Admin Workflow
1. View pending posts
2. Approve a post (publish)
3. Reject a post with reason
4. Edit any post

### Validation
1. Create post without title (fail)
2. Create post with invalid category IDs (fail)
