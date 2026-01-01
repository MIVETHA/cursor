# Backend Login Requirements for Frontend Compatibility

## ✅ YES - It Will Work Once You Implement Login Correctly!

Once you add the login endpoint to your backend with the correct response format, the frontend should work without any breaks. Here's exactly what you need to implement:

---

## 🔑 Required Login Endpoint

### Endpoint Details
- **URL:** `POST /api/auth/login`
- **Request Format:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### ✅ Required Response Format (200 OK)

**Your backend MUST return exactly this structure:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "CUSTOMER",
  "userId": 1,
  "email": "user@example.com"
}
```

### Response Field Requirements

| Field | Type | Required | Values | Notes |
|-------|------|----------|--------|-------|
| `token` | string | ✅ **YES** | JWT token string | Will be sent in `Authorization: Bearer <token>` header |
| `role` | string | ✅ **YES** | `"CUSTOMER"` or `"STAFF"` | **MUST be uppercase, exact match** |
| `userId` | number | ✅ **YES** | Integer > 0 | Used for API calls like `/api/rentals/customer/:customerId` |
| `email` | string | ✅ **YES** | Valid email | Stored for display purposes |

---

## ⚠️ Critical Requirements

### 1. Role Values MUST Be Exact
The frontend expects **exactly** these values:
- ✅ `"CUSTOMER"` (uppercase)
- ✅ `"STAFF"` (uppercase)
- ❌ `"customer"` (lowercase) - **WILL NOT WORK**
- ❌ `"Customer"` (mixed case) - **WILL NOT WORK**
- ❌ `"admin"` or any other value - **WILL NOT WORK**

### 2. Token Format
- Must be a valid JWT token string
- Will be sent in all subsequent API requests as: `Authorization: Bearer <token>`
- Your backend should validate this token on protected endpoints

### 3. userId Must Be a Number
- Must be a numeric ID (integer)
- Used by frontend to call endpoints like:
  - `GET /api/rentals/customer/{userId}`
  - `GET /api/payments/customer/{userId}`
  - `POST /api/rentals` (includes `customerId` in request body)

---

## 📋 Example Backend Implementation (Java/Spring Boot)

Here's what your backend controller should look like:

```java
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        // Validate credentials
        User user = authService.validateCredentials(request.getEmail(), request.getPassword());
        
        // Generate JWT token
        String token = jwtTokenUtil.generateToken(user);
        
        // Return response with EXACT field names
        LoginResponse response = new LoginResponse();
        response.setToken(token);
        response.setRole(user.getRole().toUpperCase()); // Ensure uppercase!
        response.setUserId(user.getId()); // Must be numeric ID
        response.setEmail(user.getEmail());
        
        return ResponseEntity.ok(response);
    }
}
```

### LoginResponse DTO Example

```java
public class LoginResponse {
    private String token;
    private String role;  // "CUSTOMER" or "STAFF"
    private Long userId;  // or Integer userId
    private String email;

    // Getters and setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    
    public String getRole() { return role; }
    public void setRole(String role) { 
        // Ensure uppercase
        this.role = role.toUpperCase(); 
    }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
```

---

## ✅ What Happens After Login (Frontend Flow)

Once your backend returns the correct login response:

1. **Frontend stores data:**
   - Token → `localStorage.getItem('auth_token')`
   - Role → `localStorage.getItem('user_role')`
   - UserId → `localStorage.getItem('user_id')`
   - Email → `localStorage.getItem('user_email')`

2. **Frontend redirects based on role:**
   - `role === "CUSTOMER"` → Redirects to `/films`
   - `role === "STAFF"` → Redirects to `/films/manage`

3. **All subsequent API calls include:**
   - Header: `Authorization: Bearer <token>`
   - Your backend should validate this token

4. **Route guards allow access:**
   - `authGuard` checks if user is authenticated ✅
   - `roleGuard` checks if user has required role ✅

5. **Components can access user data:**
   - `authService.getCurrentUserId()` → Returns the `userId` from response ✅
   - `authService.getCurrentRole()` → Returns the `role` from response ✅

---

## 🔍 Additional Endpoint (Optional but Recommended)

### Logout Endpoint
- **URL:** `POST /api/auth/logout`
- **Purpose:** Allow backend to invalidate token
- **Status:** Optional - Frontend will work without it (just clears localStorage)

**Note:** The frontend logout function will work even if this endpoint doesn't exist. It just clears the frontend storage. However, implementing it is good practice for security.

---

## ⚠️ Potential Issues to Watch Out For

### 1. CORS Configuration
Make sure your backend allows CORS requests from your frontend:
```java
@CrossOrigin(origins = "http://localhost:4200") // Adjust for your frontend URL
```

### 2. Response Content-Type
Ensure your backend returns:
```
Content-Type: application/json
```

### 3. Error Responses
For failed login (401 Unauthorized), return:
```json
{
  "message": "Invalid email or password"
}
```
The frontend will display `error.error?.message` from the response.

### 4. Token Validation on Other Endpoints
After login, the frontend sends the token in all requests:
```
Authorization: Bearer <token>
```
Make sure your backend validates this token on protected endpoints.

---

## ✅ Testing Checklist

Once you implement the login endpoint, test these:

1. ✅ Login with customer credentials → Should redirect to `/films`
2. ✅ Login with staff credentials → Should redirect to `/films/manage`
3. ✅ Check browser DevTools → Token stored in localStorage
4. ✅ Check Network tab → All API calls include `Authorization: Bearer <token>` header
5. ✅ Try accessing protected routes → Should work (not redirect to login)
6. ✅ Try accessing `/checkout` → Should work (userId available)
7. ✅ Try accessing `/rentals` → Should work (userId available)

---

## 🎯 Summary

**YES, it will work without breaks once you:**

1. ✅ Implement `POST /api/auth/login` endpoint
2. ✅ Return response with exact structure: `{token, role, userId, email}`
3. ✅ Ensure `role` is exactly `"CUSTOMER"` or `"STAFF"` (uppercase)
4. ✅ Ensure `userId` is a number
5. ✅ Validate the JWT token on protected endpoints

The frontend is **fully ready** - it just needs your backend to return the correct login response format! 🚀

---

## 📝 Quick Reference

**Frontend expects:**
```
POST /api/auth/login
Request: {email: string, password: string}
Response: {token: string, role: "CUSTOMER"|"STAFF", userId: number, email: string}
```

**That's it!** Everything else in the frontend is already set up to work with this response. ✅

