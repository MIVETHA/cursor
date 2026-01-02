# Quick Start Guide - Testing Your Application

## ✅ Status Check

**Good News:** No linting errors found! Your code is ready to test.

---

## 🚀 Quick Start Commands

### Step 1: Start Backend (Spring Boot)

Open a **new terminal/PowerShell window** and run:

```powershell
# Navigate to backend
cd Film-Rental_Store\backend\newupdatedfilmrentalproject\backend

# Build the project
mvn clean install

# Start the backend server
mvn spring-boot:run


**Wait for:** `Started FilmrentalApplication in X.XXX seconds`

**Backend URL:** http://localhost:8080

---

### Step 2: Start Frontend (Angular)

Open **another terminal/PowerShell window** and run:

```powershell
# Navigate to project root (if not already there)
cd c:\Users\jayas\OneDrive\Desktop\cursor

# Install dependencies (first time only)
npm install

# Start the frontend server
npm start
# OR
ng serve
```

**Wait for:** `Angular Live Development Server is listening on localhost:4200`

**Frontend URL:** http://localhost:4200

---

## 🧪 Quick Test Checklist

### 1. Test Backend is Running

Open browser and go to:
- http://localhost:8080/api/actors
- http://localhost:8080/api/categories
- http://localhost:8080/api/languages

**Expected:** JSON arrays (may be empty if no data)

### 2. Test Authentication Endpoint

Using **Postman** or **curl**:

```powershell
# Test login endpoint
Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"test@example.com","password":"test"}'
```

**Note:** You need Staff/Customer records in your database with matching emails.

### 3. Test Frontend

1. Open browser: **http://localhost:4200**
2. Try to navigate to `/login`
3. Check browser console (F12) for any errors

---

## ⚠️ Important Notes

### Database Setup Required

Before testing, ensure:

1. **Database is running** (MySQL/PostgreSQL)
2. **Database connection** is configured in:
   - `Film-Rental_Store/backend/.../src/main/resources/application.properties`

3. **Sample data exists:**
   - At least one **Staff** record with email and password
   - At least one **Customer** record with email
   - Some **Film** records for testing

### Create Test Staff Record (SQL Example)

```sql
INSERT INTO staff (first_name, last_name, email, username, password, active, address_id, store_id)
VALUES ('Admin', 'User', 'admin@example.com', 'admin', 'admin123', true, 1, 1);
```

### Create Test Customer Record (SQL Example)

```sql
INSERT INTO customer (store_id, address_id, first_name, last_name, email, active)
VALUES (1, 1, 'John', 'Doe', 'customer@example.com', true);
```

---

## 🔍 Troubleshooting

### Backend Won't Start

**Check:**
1. Port 8080 is not in use
2. Database connection is correct
3. Java version is 17+

**Fix Port Issue:**
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Frontend Can't Connect

**Check:**
1. Backend is running on port 8080
2. `src/environments/environment.ts` has: `apiUrl: 'http://localhost:8080/api'`
3. No CORS errors in browser console

### Authentication Not Working

**Check:**
1. Database has Staff/Customer records
2. Email matches exactly (case-sensitive)
3. For Staff: password matches exactly
4. Check backend logs for errors

---

## 📋 Full Testing Guide

For detailed testing instructions, see: **TESTING_GUIDE.md**

---

## 🎯 What to Test First

1. ✅ **Backend starts** without errors
2. ✅ **Frontend starts** without errors  
3. ✅ **Login endpoint** responds (even if no user found)
4. ✅ **Film listing** endpoint works
5. ✅ **Frontend login page** loads
6. ✅ **Frontend can call backend APIs**

---

**Ready to test! Start with backend, then frontend, then try logging in.** 🚀

