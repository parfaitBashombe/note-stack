# Category Management Testing Guide

Test category creation, listing, updating, and deletion endpoints.

## Base URL
```
http://localhost:5000/api/categories
```

## Public vs Protected Endpoints

**Public:** List categories, Get category by slug  
**Protected (Manager/Admin):** Create, Update, Delete categories

## 1. List All Categories

**Endpoint:** `GET /`

**Description:** Get all categories (public)

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-1",
      "name": "Technology",
      "slug": "technology",
      "description": "Articles about technology and innovation",
      "color": "#3B82F6",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    {
      "id": "uuid-2",
      "name": "Health & Wellness",
      "slug": "health-wellness",
      "description": "Health tips and wellness advice",
      "color": "#10B981",
      "created_at": "2024-01-02T00:00:00.000Z"
    }
  ]
}
```

## 2. Get Category by Slug

**Endpoint:** `GET /:slug`

**Description:** Get a single category by its slug (public)

**Example:** `GET /technology`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "name": "Technology",
    "slug": "technology",
    "description": "Articles about technology and innovation",
    "color": "#3B82F6",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Category not found"
}
```

## 3. Create Category

**Endpoint:** `POST /`

**Description:** Create a new category (Manager/Admin only)

**Required Role:** Manager or Admin

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "name": "Travel",
  "description": "Travel guides and destination reviews",
  "color": "#F59E0B"
}
```

**Field Requirements:**
- `name`: 2-100 characters, required
- `description`: optional
- `color`: hex color code (#RRGGBB), optional

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "name": "Travel",
    "slug": "travel",
    "description": "Travel guides and destination reviews",
    "color": "#F59E0B",
    "created_at": "2024-01-03T00:00:00.000Z"
  }
}
```

**Error Response (409 - Duplicate):**
```json
{
  "success": false,
  "error": "Category with this name already exists"
}
```

**Error Response (400 - Invalid Color):**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "body.color",
      "message": "Invalid hex color code"
    }
  ]
}
```

## 4. Update Category

**Endpoint:** `PUT /:id`

**Description:** Update an existing category (Manager/Admin only)

**Required Role:** Manager or Admin

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body (all fields optional):**
```json
{
  "name": "Tech & Innovation",
  "description": "Updated description for technology category",
  "color": "#2563EB"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "name": "Tech & Innovation",
    "slug": "tech-innovation",
    "description": "Updated description for technology category",
    "color": "#2563EB",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Category not found"
}
```

**Note:** Updating the name will automatically regenerate the slug

## 5. Delete Category

**Endpoint:** `DELETE /:id`

**Description:** Delete a category (Manager/Admin only)

**Required Role:** Manager or Admin

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Category deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Category not found"
}
```

## Testing Scenarios

### Public Access
1. List all categories without authentication
2. Get a specific category by slug
3. Verify both work without tokens

### Category Creation (Manager/Admin)
1. Login as Manager or Admin
2. Create a new category with name and color
3. Verify slug is auto-generated from name
4. Try creating duplicate category (should fail)

### Category Updates
1. Update category name
2. Verify slug is regenerated
3. Update only description
4. Update only color

### Category Deletion
1. Delete a category
2. Verify it's removed from the list
3. Try to get deleted category by slug (should fail)

### Validation Testing
1. Try creating category with invalid color code
2. Try creating category with name too short
3. Try creating category with empty name

### Permission Testing
1. Try to create category as regular user (should fail)
2. Try to update category as writer (should fail)
3. Try to delete category without authentication (should fail)

## Notes

- Slugs are automatically generated from category names
- Slugs are URL-friendly (lowercase, hyphens for spaces)
- Color codes must be valid hex format (#RRGGBB)
- Deleting a category will also delete its associations with posts
- Categories are sorted alphabetically by name in list endpoint
