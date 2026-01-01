# How Login Determines Customer vs Staff Role

## 🔑 Key Point: The BACKEND Determines the Role

The frontend **does NOT** determine if a user is Customer or Staff. The **backend API** determines this based on the user's credentials and returns the role in the login response.

---

## 📋 Complete Login Flow

### Step 1: User Enters Credentials
User enters:
- **Email**: `customer@example.com` OR `staff@example.com`
- **Password**: `password123`

**Note:** The frontend doesn't know or care which role the user has at this point.

### Step 2: Frontend Sends Login Request
```typescript
// Frontend sends to backend
POST /api/auth/login
{
  "email": "customer@example.com",
  "password": "password123"
}
```

### Step 3: Backend Validates & Determines Role
**This happens on the BACKEND:**
1. Backend validates the email and password
2. Backend looks up the user in the database
3. Backend checks the user's role (Customer or Staff)
4. Backend generates a JWT token
5. Backend returns the response with the role

**Backend Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "CUSTOMER",  // ← BACKEND sets this!
  "userId": 1,
  "email": "customer@example.com"
}
```

OR for staff:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "STAFF",  // ← BACKEND sets this!
  "userId": 2,
  "email": "staff@example.com"
}
```

### Step 4: Frontend Receives Role & Stores It
```typescript
// In AuthService.setAuthState()
private setAuthState(response: LoginResponse): void {
  // Store role from backend response
  localStorage.setItem('user_role', response.role);  // "CUSTOMER" or "STAFF"
  
  // Update auth state
  this.authStateSubject.next({
    role: response.role,  // Use the role from backend
    // ...
  });
  
  // Update role service
  this.roleService.setRole(response.role);
}
```

### Step 5: Frontend Redirects Based on Role
```typescript
// In LoginComponent.redirectBasedOnRole()
private redirectBasedOnRole(): void {
  const role = this.authService.getCurrentRole();  // Get role from backend response
  
  if (role === 'CUSTOMER') {
    this.router.navigate(['/films']);  // → Customer Films page
  } else if (role === 'STAFF') {
    this.router.navigate(['/films/manage']);  // → Staff Film Management
  }
}
```

---

## 🔍 How Backend Determines Role

The backend Spring Boot application determines the role by:

1. **Database Lookup**: User table likely has a `role` column
   ```sql
   SELECT email, password, role FROM users WHERE email = ?
   -- Returns: role = 'CUSTOMER' or 'STAFF'
   ```

2. **User Entity**: Spring Boot entity might look like:
   ```java
   @Entity
   public class User {
       private String email;
       private String password;
       private String role;  // "CUSTOMER" or "STAFF"
   }
   ```

3. **Login Service**: Backend service returns the role:
   ```java
   public LoginResponse login(LoginRequest request) {
       User user = userRepository.findByEmail(request.getEmail());
       // Validate password...
       return new LoginResponse(
           token,
           user.getRole(),  // Backend returns the role from database
           user.getId(),
           user.getEmail()
       );
   }
   ```

---

## 📊 Visual Flow Diagram

```
┌─────────────┐
│   USER      │
│  Enters     │
│ Credentials │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  FRONTEND       │
│  Sends POST     │
│  /api/auth/login│
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│   BACKEND       │
│  1. Validates   │
│  2. Looks up DB │
│  3. Gets role   │ ← ROLE DETERMINED HERE
│  4. Returns     │
│     {role: ...} │
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│  FRONTEND       │
│  1. Receives    │
│     role from   │
│     backend     │
│  2. Stores role │
│  3. Redirects   │
│     based on    │
│     role        │
└─────────────────┘
```

---

## 💾 Where Role is Stored

After login, the role is stored in:

1. **localStorage**: `localStorage.getItem('user_role')` → `"CUSTOMER"` or `"STAFF"`
2. **AuthService State**: In-memory observable state
3. **RoleService**: Observable for role-based UI updates

---

## 🎯 Example Scenarios

### Scenario 1: Customer Login
```
User enters: customer@example.com / password123
       ↓
Backend checks database → finds user with role = "CUSTOMER"
       ↓
Backend returns: { role: "CUSTOMER", ... }
       ↓
Frontend receives: role = "CUSTOMER"
       ↓
Frontend redirects to: /films (Customer Films page)
       ↓
Header shows: Films | Cart | My Rentals | Payments
```

### Scenario 2: Staff Login
```
User enters: staff@example.com / password123
       ↓
Backend checks database → finds user with role = "STAFF"
       ↓
Backend returns: { role: "STAFF", ... }
       ↓
Frontend receives: role = "STAFF"
       ↓
Frontend redirects to: /films/manage (Staff Film Management)
       ↓
 Header shows: Films | Inventory | Rentals | Reports
 ```

---

## 🔒 Role-Based Access Control

After login, the role is used to:

1. **Show/Hide Navigation Items**: 
   - Customers see: Films, Cart, My Rentals, Payments
   - Staff see: Films, Inventory, Rentals, Reports

2. **Route Protection**:
   - Customer routes require `role === 'CUSTOMER'`
   - Staff routes require `role === 'STAFF'`
   - Guards redirect if role doesn't match

3. **UI Elements**:
   - `*hasRole="'CUSTOMER'"` → Shows only for customers
   - `*hasRole="'STAFF'"` → Shows only for staff

---

## ✅ Summary

**Key Answer:** The login form itself doesn't determine the role. The **backend API** determines the role based on the user's credentials and returns it in the login response. The frontend then uses that role to:

1. Redirect to the appropriate page
2. Show the correct navigation menu
3. Control access to routes
4. Display role-specific UI elements

**The backend is the source of truth for user roles!** 🎯
