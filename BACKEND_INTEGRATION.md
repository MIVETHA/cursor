# Backend Integration Guide

This document provides detailed information about integrating the Angular frontend with your Spring Boot backend.

## API Base URL Configuration

The API base URL is configured through environment files:

- **Development**: `src/environments/environment.ts`
- **Production**: `src/environments/environment.prod.ts`

Default: `http://localhost:8080/api`

To change the API URL, edit the `apiUrl` property in the appropriate environment file.

## Required Backend Endpoints

### Authentication Endpoints

#### POST /api/auth/login
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "jwt-token-here",
  "role": "CUSTOMER",
  "userId": 1,
  "email": "user@example.com"
}
```

**IMPORTANT - Role Determination:**
- **The backend MUST determine the role** based on the user's credentials
- Backend should look up the user in the database and return their role
- Role MUST be either `"CUSTOMER"` or `"STAFF"` (exact strings, case-sensitive)
- The frontend uses this role to:
  - Redirect customers to `/films` (Films browsing page)
  - Redirect staff to `/films/manage` (Film Management page)
  - Show appropriate navigation menu
  - Control route access
- Token will be stored and sent in Authorization header: `Bearer <token>`

**Example Backend Logic:**
```java
// Backend should check user's role from database
User user = userRepository.findByEmail(loginRequest.getEmail());
// Validate password...
String role = user.getRole(); // Get from database: "CUSTOMER" or "STAFF"
return new LoginResponse(token, role, user.getId(), user.getEmail());
```

---

### Film Endpoints

#### GET /api/films
**Query Parameters:**
- `title` (optional): Filter by title
- `actorId` (optional): Filter by actor
- `categoryId` (optional): Filter by category
- `languageId` (optional): Filter by language
- `rating` (optional): Filter by rating (G, PG, PG-13, R, NC-17)
- `releaseYear` (optional): Filter by release year
- `minPrice` (optional): Minimum rental rate
- `maxPrice` (optional): Maximum rental rate
- `page` (optional): Page number (0-based)
- `size` (optional): Page size

**Response (200 OK):**
```json
{
  "content": [
    {
      "filmId": 1,
      "title": "Film Title",
      "description": "Film description",
      "releaseYear": 2000,
      "languageId": 1,
      "rentalDuration": 3,
      "rentalRate": 4.99,
      "length": 120,
      "replacementCost": 19.99,
      "rating": "PG-13",
      "lastUpdate": "2024-01-01T00:00:00",
      "language": {
        "languageId": 1,
        "name": "English"
      },
      "categories": [
        {
          "categoryId": 1,
          "name": "Action"
        }
      ],
      "actors": [
        {
          "actorId": 1,
          "firstName": "John",
          "lastName": "Doe"
        }
      ],
      "availableInventory": 5
    }
  ],
  "totalElements": 100,
  "totalPages": 10,
  "size": 12,
  "number": 0
}
```

**Important:** `availableInventory` should be calculated from the Inventory table (count of available copies).

#### GET /api/films/:id
**Response (200 OK):** Same structure as single film object in the array above.

#### POST /api/films (Staff Only)
**Request Body:**
```json
{
  "title": "New Film",
  "description": "Description",
  "releaseYear": 2024,
  "languageId": 1,
  "rentalDuration": 3,
  "rentalRate": 4.99,
  "length": 120,
  "replacementCost": 19.99,
  "rating": "PG-13",
  "categoryIds": [1, 2],
  "actorIds": [1, 2, 3]
}
```

**Response (201 Created):** Film object with generated `filmId`.

#### PUT /api/films/:id (Staff Only)
**Request Body:** Same as POST, all fields optional.

**Response (200 OK):** Updated film object.

#### DELETE /api/films/:id (Staff Only)
**Response (204 No Content):** No response body.

#### GET /api/actors
**Response (200 OK):**
```json
[
  {
    "actorId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "lastUpdate": "2024-01-01T00:00:00"
  }
]
```

#### GET /api/categories
**Response (200 OK):**
```json
[
  {
    "categoryId": 1,
    "name": "Action",
    "lastUpdate": "2024-01-01T00:00:00"
  }
]
```

#### GET /api/languages
**Response (200 OK):**
```json
[
  {
    "languageId": 1,
    "name": "English",
    "lastUpdate": "2024-01-01T00:00:00"
  }
]
```

---

### Rental Endpoints

#### POST /api/rentals
**Request Body:**
```json
{
  "filmId": 1,
  "customerId": 1
}
```

**Response (201 Created):**
```json
{
  "rentalId": 1,
  "inventoryId": 10,
  "rentalDate": "2024-01-01T00:00:00",
  "filmId": 1,
  "message": "Rental created successfully"
}
```

**Important:**
- Backend must resolve available inventory for the film
- Backend must create rental with `inventory_id`
- Backend should handle inventory availability check

#### GET /api/rentals/customer/:customerId
**Response (200 OK):**
```json
[
  {
    "rentalId": 1,
    "rentalDate": "2024-01-01T00:00:00",
    "inventoryId": 10,
    "customerId": 1,
    "returnDate": null,
    "staffId": 1,
    "lastUpdate": "2024-01-01T00:00:00",
    "film": {
      "filmId": 1,
      "title": "Film Title",
      "rentalRate": 4.99
    }
  }
]
```

#### GET /api/rentals (Staff Only)
**Response (200 OK):** Same structure as customer rentals endpoint, but returns all rentals.

---

### Payment Endpoints

#### POST /api/payments
**Request Body:**
```json
{
  "rentalId": 1,
  "amount": 4.99,
  "customerId": 1
}
```

**Response (201 Created):**
```json
{
  "paymentId": 1,
  "amount": 4.99,
  "paymentDate": "2024-01-01T00:00:00",
  "rentalId": 1
}
```

#### GET /api/payments/customer/:customerId
**Response (200 OK):**
```json
[
  {
    "paymentId": 1,
    "customerId": 1,
    "staffId": 1,
    "rentalId": 1,
    "amount": 4.99,
    "paymentDate": "2024-01-01T00:00:00",
    "lastUpdate": "2024-01-01T00:00:00"
  }
]
```

#### GET /api/payments (Staff Only)
**Response (200 OK):** Same structure as customer payments endpoint, but returns all payments.

---

### Inventory Endpoints

#### GET /api/inventory
**Response (200 OK):**
```json
[
  {
    "inventoryId": 1,
    "filmId": 1,
    "storeId": 1,
    "lastUpdate": "2024-01-01T00:00:00",
    "film": {
      "filmId": 1,
      "title": "Film Title",
      "rentalRate": 4.99
    },
    "store": {
      "storeId": 1,
      "managerStaffId": 1,
      "addressId": 1
    }
  }
]
```

#### GET /api/inventory/store/:storeId
**Response (200 OK):** Same structure as GET /api/inventory, filtered by store.

#### POST /api/inventory (Staff Only)
**Request Body:**
```json
{
  "filmId": 1,
  "storeId": 1,
  "quantity": 5
}
```

**Response (201 Created):**
```json
{
  "inventoryId": 1,
  "filmId": 1,
  "storeId": 1,
  "message": "Inventory created successfully"
}
```

**Note:** The `quantity` field indicates how many copies to add. Backend should create multiple inventory records.

#### DELETE /api/inventory/:id (Staff Only)
**Response (204 No Content):** No response body.

#### GET /api/stores
**Response (200 OK):**
```json
[
  {
    "storeId": 1,
    "managerStaffId": 1,
    "addressId": 1,
    "lastUpdate": "2024-01-01T00:00:00"
  }
]
```

---

## Error Response Format

All endpoints should return errors in the following format:

**Response (400/401/404/500):**
```json
{
  "message": "Error message description",
  "status": 400,
  "timestamp": "2024-01-01T00:00:00"
}
```

---

## Authentication & Authorization

### Token Format
- All authenticated requests should include header: `Authorization: Bearer <token>`
- Token is obtained from login endpoint
- Token should be validated on all protected endpoints

### Role-Based Access
- Endpoints marked as "Staff Only" should check for `STAFF` role
- Customer endpoints should check for `CUSTOMER` role
- Return 403 Forbidden if role doesn't match

---

## CORS Configuration

The backend must allow CORS requests from the frontend origin:

```java
@CrossOrigin(origins = "http://localhost:4200")
```

Or configure globally in your Spring Boot configuration.

---

## Important Domain Rules

1. **Film → Inventory → Rental Relationship**
   - Films are NOT rented directly
   - Rentals MUST reference `inventory_id`
   - Availability is derived from Inventory count

2. **No Cart Entity**
   - Cart exists only in frontend (localStorage)
   - Cart operations don't make backend calls
   - Rentals are created only at checkout

3. **Inventory Resolution**
   - Backend resolves available inventory when creating rental
   - Check inventory availability before rental creation
   - Handle cases where inventory is not available

---

## Testing Checklist

- [ ] Login endpoint returns correct role (CUSTOMER or STAFF)
- [ ] Films endpoint supports all filter parameters
- [ ] Films endpoint returns paginated results
- [ ] Film creation includes category and actor assignment
- [ ] Rental creation resolves inventory correctly
- [ ] Payment creation works after rental
- [ ] Inventory endpoints support store filtering
- [ ] All staff endpoints require STAFF role
- [ ] All customer endpoints require CUSTOMER role
- [ ] CORS is properly configured
- [ ] Error responses follow standard format

---

## Common Issues & Solutions

### Issue: CORS Error
**Solution:** Configure CORS in Spring Boot to allow requests from `http://localhost:4200`

### Issue: 401 Unauthorized
**Solution:** Check that JWT token is being sent in Authorization header, verify token validation

### Issue: Films not showing availability
**Solution:** Ensure `availableInventory` field is calculated and included in response

### Issue: Rental creation fails
**Solution:** Check inventory availability logic, ensure inventory_id is properly set

---

## Contact & Support

For backend integration issues, refer to your Spring Boot backend repository documentation.
