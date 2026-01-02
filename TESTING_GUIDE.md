# Application Testing Guide

**Date:** Generated after all compatibility fixes  
**Purpose:** Guide to test the backend-frontend integration

---

## Prerequisites

1. **Backend Requirements:**
   - Java 17 or higher
   - Maven 3.6+
   - Database (MySQL/PostgreSQL) configured

2. **Frontend Requirements:**
   - Node.js 18+ 
   - npm or yarn

---

## Step 1: Start the Backend

### 1.1 Navigate to Backend Directory
```bash
cd Film-Rental_Store/backend/newupdatedfilmrentalproject/backend
```

### 1.2 Check Database Configuration
Verify `src/main/resources/application.properties` has correct database settings:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_database
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 1.3 Build and Run Backend
```bash
# Build the project
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
```

**Expected Output:**
```
Started FilmrentalApplication in X.XXX seconds
```

**Backend should be running on:** `http://localhost:8080`

---

## Step 2: Start the Frontend

### 2.1 Navigate to Frontend Directory
```bash
cd ../../../../  # Back to workspace root
# Or if you're in a different location:
cd c:\Users\jayas\OneDrive\Desktop\cursor
```

### 2.2 Install Dependencies (if not already done)
```bash
npm install
```

### 2.3 Start Angular Development Server
```bash
ng serve
# Or
npm start
```

**Expected Output:**
```
✔ Browser application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

**Frontend should be running on:** `http://localhost:4200`

---

## Step 3: Test Authentication

### 3.1 Test Login Endpoint (Backend)

**Using Postman or curl:**

```bash
# Test Staff Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "staff@example.com",
    "password": "staff_password"
  }'
```

**Expected Response:**
```json
{
  "token": "token_...",
  "role": "STAFF",
  "userId": 1,
  "email": "staff@example.com"
}
```

```bash
# Test Customer Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@example.com",
    "password": ""
  }'
```

**Expected Response:**
```json
{
  "token": "token_...",
  "role": "CUSTOMER",
  "userId": 1,
  "email": "customer@example.com"
}
```

### 3.2 Test Login in Frontend

1. Open browser: `http://localhost:4200`
2. Navigate to login page: `http://localhost:4200/login`
3. Enter email and password
4. Click "Login"
5. **Expected:** Redirect based on role:
   - **CUSTOMER** → `/films` (Films browsing page)
   - **STAFF** → `/films/manage` (Film Management page)

---

## Step 4: Test Film Endpoints

### 4.1 Test Film Listing with Filters

**Backend Test:**
```bash
# Get all films (paginated)
curl http://localhost:8080/api/films?page=0&size=20

# Get films with filters
curl "http://localhost:8080/api/films?title=action&releaseYear=2000&page=0&size=10"
```

**Expected Response:**
```json
{
  "content": [...],
  "totalElements": 100,
  "totalPages": 10,
  "size": 10,
  "number": 0
}
```

### 4.2 Test Film by ID

```bash
curl http://localhost:8080/api/films/1
```

### 4.3 Test Film CRUD (Staff Only)

```bash
# Create Film
curl -X POST http://localhost:8080/api/films \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "New Film",
    "description": "Description",
    "releaseYear": 2024,
    "languageId": 1,
    "rentalDuration": 3,
    "rentalRate": 4.99,
    "replacementCost": 20
  }'

# Update Film
curl -X PUT http://localhost:8080/api/films/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{...}'

# Delete Film
curl -X DELETE http://localhost:8080/api/films/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4.4 Test in Frontend

1. Navigate to `/films` (after login)
2. **Expected:** See list of films with pagination
3. Try filters (title, actor, category, language, etc.)
4. Click on a film to see details
5. **Staff:** Navigate to `/films/manage` to create/edit/delete films

---

## Step 5: Test Other Endpoints

### 5.1 Test Actors, Categories, Languages

```bash
# Get all actors
curl http://localhost:8080/api/actors

# Get all categories
curl http://localhost:8080/api/categories

# Get all languages
curl http://localhost:8080/api/languages
```

**Expected:** JSON arrays of respective entities

### 5.2 Test Rentals

```bash
# Get all rentals (Staff)
curl http://localhost:8080/api/rentals \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get customer rentals
curl http://localhost:8080/api/rentals/customer/1 \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create rental
curl -X POST http://localhost:8080/api/rentals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "inventoryId": 1,
    "customerId": 1,
    "staffId": 1
  }'
```

### 5.3 Test Payments

```bash
# Get all payments
curl http://localhost:8080/api/payments \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get customer payments
curl http://localhost:8080/api/payments/customer/1 \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create payment
curl -X POST http://localhost:8080/api/payments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "customerId": 1,
    "staffId": 1,
    "rentalId": 1,
    "amount": 4.99
  }'
```

### 5.4 Test Inventory

```bash
# Get all inventory
curl http://localhost:8080/api/inventory

# Get inventory by store
curl http://localhost:8080/api/inventory/store/1

# Get inventory by film
curl http://localhost:8080/api/inventory/film/1
```

### 5.5 Test Stores

```bash
# Get all stores
curl http://localhost:8080/api/stores

# Get store by ID
curl http://localhost:8080/api/stores/1
```

---

## Step 6: Frontend Integration Testing

### 6.1 Test Complete User Flow (Customer)

1. **Login as Customer**
   - Go to `/login`
   - Enter customer email/password
   - Should redirect to `/films`

2. **Browse Films**
   - View film list
   - Use filters (title, actor, category, language)
   - Click on film to see details
   - Add film to cart

3. **Checkout**
   - Go to `/cart`
   - Review items
   - Go to `/checkout`
   - Complete rental and payment

4. **View Rentals**
   - Go to `/rentals`
   - Should see customer's rentals

5. **View Payments**
   - Go to `/payments`
   - Should see customer's payment history

### 6.2 Test Complete User Flow (Staff)

1. **Login as Staff**
   - Go to `/login`
   - Enter staff email/password
   - Should redirect to `/films/manage`

2. **Manage Films**
   - Create new film
   - Edit existing film
   - Delete film

3. **Manage Inventory**
   - Go to `/inventory`
   - View inventory by store/film
   - Add/remove inventory

4. **Manage Rentals**
   - Go to `/rentals/manage`
   - View all rentals
   - Update return dates

5. **Manage Payments**
   - Go to `/payments/manage`
   - View all payments
   - View revenue reports

---

## Step 7: Common Issues & Troubleshooting

### Issue 1: Backend Won't Start

**Symptoms:**
- Port 8080 already in use
- Database connection error

**Solutions:**
```bash
# Check if port 8080 is in use
netstat -ano | findstr :8080

# Kill process using port 8080 (Windows)
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8081
```

### Issue 2: Frontend Can't Connect to Backend

**Symptoms:**
- CORS errors in browser console
- 404 errors for API calls

**Solutions:**
1. Verify backend is running on `http://localhost:8080`
2. Check `src/environments/environment.ts` has correct API URL:
   ```typescript
   apiUrl: 'http://localhost:8080/api'
   ```
3. Add CORS configuration to backend if needed (in `FilmrentalApplication.java` or config class)

### Issue 3: Authentication Not Working

**Symptoms:**
- Login returns 404
- Token not being sent

**Solutions:**
1. Verify `AuthController` is created and accessible
2. Check database has Staff/Customer records with emails
3. Verify token is stored in localStorage after login
4. Check browser console for errors

### Issue 4: Film Listing Not Working

**Symptoms:**
- Empty list
- Filters not working
- Pagination errors

**Solutions:**
1. Verify database has film records
2. Check backend logs for errors
3. Test endpoint directly with curl/Postman
4. Verify pagination response structure matches frontend expectations

---

## Step 8: Verification Checklist

### Backend Endpoints ✅

- [ ] `POST /api/auth/login` - Returns token, role, userId, email
- [ ] `POST /api/auth/logout` - Returns success message
- [ ] `GET /api/films` - Returns paginated films with filters
- [ ] `GET /api/films/{id}` - Returns single film
- [ ] `POST /api/films` - Creates film (Staff only)
- [ ] `PUT /api/films/{id}` - Updates film (Staff only)
- [ ] `DELETE /api/films/{id}` - Deletes film (Staff only)
- [ ] `GET /api/actors` - Returns all actors
- [ ] `GET /api/categories` - Returns all categories
- [ ] `GET /api/languages` - Returns all languages
- [ ] `GET /api/rentals` - Returns all rentals
- [ ] `GET /api/rentals/{id}` - Returns rental by ID
- [ ] `GET /api/rentals/customer/{id}` - Returns customer rentals
- [ ] `POST /api/rentals` - Creates rental
- [ ] `GET /api/payments` - Returns all payments
- [ ] `GET /api/payments/{id}` - Returns payment by ID
- [ ] `GET /api/payments/customer/{id}` - Returns customer payments
- [ ] `POST /api/payments` - Creates payment
- [ ] `GET /api/inventory` - Returns all inventory
- [ ] `GET /api/inventory/{id}` - Returns inventory by ID
- [ ] `GET /api/stores` - Returns all stores
- [ ] `GET /api/stores/{id}` - Returns store by ID

### Frontend Features ✅

- [ ] Login page works and redirects correctly
- [ ] Film listing displays with pagination
- [ ] Film filters work (title, actor, category, language, etc.)
- [ ] Film details page loads
- [ ] Cart functionality works
- [ ] Checkout creates rental and payment
- [ ] Rentals page shows customer rentals
- [ ] Payments page shows customer payments
- [ ] Staff can manage films
- [ ] Staff can manage inventory
- [ ] Staff can manage rentals
- [ ] Staff can manage payments

---

## Quick Test Commands

### Test All Critical Endpoints (PowerShell)

```powershell
# Test Authentication
Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"test@example.com","password":"test"}'

# Test Film Listing
Invoke-RestMethod -Uri "http://localhost:8080/api/films?page=0&size=10"

# Test Actors
Invoke-RestMethod -Uri "http://localhost:8080/api/actors"

# Test Categories
Invoke-RestMethod -Uri "http://localhost:8080/api/categories"

# Test Languages
Invoke-RestMethod -Uri "http://localhost:8080/api/languages"
```

---

## Next Steps

1. **Add Test Data:** Ensure database has sample Staff and Customer records
2. **Test Authentication:** Verify login works for both roles
3. **Test Film Operations:** Verify CRUD operations work
4. **Test Complete Flows:** Test end-to-end user journeys
5. **Fix Any Issues:** Address any errors found during testing

---

**Good luck with testing! 🚀**

