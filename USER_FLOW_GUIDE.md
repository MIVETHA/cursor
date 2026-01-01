# Film Rental Store - Complete User Flow Guide

This guide explains the complete user journey from opening the application to using all features.

---

## 🌐 Initial Application Access

### Step 1: Open the Application
1. Start the application: `npm start`
2. Open browser: Navigate to `http://localhost:4200`
3. You'll see the **Home Page** with:
   - Welcome message
   - "Get Started" button → redirects to Login
   - "Browse Films" button → redirects to Films (requires login)

---

## 🔐 Authentication Flow

### Step 2: Login

**Option A: Click "Get Started" from Home**
1. Click the **"Get Started"** button on home page
2. You're redirected to `/login`

**Option B: Click "Login" from Header**
1. Click **"Login"** button in the top-right corner of the header
2. You're redirected to `/login`

### Step 3: Enter Credentials
1. Enter your **Email address**
2. Enter your **Password**
3. Click **"Sign in"** button

### Step 4: Automatic Redirect After Login
- **If you're a CUSTOMER**: Automatically redirected to `/films` (Films browsing page)
- **If you're STAFF**: Automatically redirected to `/films/manage` (Film Management page)

---

## 👤 CUSTOMER FLOW

### 🎬 Browse Films (`/films`)

**What you can do:**
1. **View Films**: See all available films in a grid layout
2. **Apply Filters**:
   - **Film Title**: Type to search by title
   - **Actor**: Select from dropdown
   - **Category**: Select from dropdown
   - **Language**: Select from dropdown
   - **Rating**: Select (G, PG, PG-13, R, NC-17)
   - **Release Year**: Enter year
   - **Price Range**: Enter min/max price
   - **Clear Filters**: Reset all filters

3. **Film Information Displayed**:
   - Film title
   - Category
   - Language
   - Rating
   - Release year
   - Rental rate
   - Availability (number of copies)

4. **Actions Available**:
   - **"Add to Cart"** button: Adds film to cart (if available)
   - **"Details"** button: View full film details

5. **Pagination**: Navigate through pages if there are many films

### 📄 Film Details (`/films/:id`)

**Access:** Click "Details" button on any film card

**What you see:**
- Full film information
- Description
- Complete details (category, language, rating, year, length, rental duration)
- Pricing information (rental rate, replacement cost)
- Availability count
- Cast (actors list)
- Categories list

**Actions:**
- **"Add to Cart"** button: Add to cart from details page
- **"View Cart"** button: Go to cart page
- **"← Back to Films"** link: Return to films list

### 🛒 Shopping Cart (`/cart`)

**Access:** Click "Cart" in the navigation menu (shows item count badge)

**What you see:**
- List of all films in your cart
- Each item shows:
  - Film title
  - Rental rate
  - Total price

**Actions:**
- **"Remove"** button (trash icon): Remove item from cart
- **"Clear Cart"** button: Remove all items (with confirmation)
- **"Continue Shopping"** button: Go back to films page
- **"Proceed to Checkout"** button: Start checkout process

**Note:** Cart is stored in browser localStorage, persists across sessions

### 💳 Checkout (`/checkout`)

**Access:** Click "Proceed to Checkout" from cart page

**Flow:**
1. **Review Order**: See all items in your cart with prices
2. **Click "Complete Checkout"** button
3. **Processing**: 
   - For each film in cart:
     - Rental is created (backend resolves inventory)
     - Payment is created
     - Status updates in real-time (Pending → Processing → Rented/Error)
4. **Success**: 
   - Cart is automatically cleared
   - Success message displayed
   - Options to:
     - **"View My Rentals"**: Go to rentals page
     - **"Continue Shopping"**: Go back to films page

**If Errors:**
- Individual items show error status
- Successful rentals are still processed
- Failed items can be retried

### 📋 My Rentals (`/rentals`)

**Access:** Click "My Rentals" in navigation menu

**What you see:**
- List of all your rentals
- For each rental:
  - Film title
  - Rental date
  - Return date (or "Not returned")
  - Rental ID
  - Status badge (Returned/Rented)

**If No Rentals:**
- Message: "You haven't rented any films yet"
- **"Browse Films"** button to start renting

### 💰 Payments (`/payments`)

**Access:** Click "Payments" in navigation menu

**What you see:**
- List of all your payment transactions
- Payment details:
  - Payment ID
  - Rental ID
  - Amount paid
  - Payment date

**If No Payments:**
- Message displayed (empty state)

---

## 👔 STAFF FLOW

### 🎞️ Film Management (`/films/manage`)

**Access:** Automatically redirected after login, or click "Films" in staff menu

**What you can do:**

#### View Films
- See all films in a table
- **Search**: Enter film title in search bar
- **Pagination**: Navigate through pages

#### Add New Film
1. Click **"Add New Film"** button (top-right)
2. Fill in the form:
   - **Title** * (required)
   - **Description** (optional)
   - **Release Year** (optional)
   - **Language** * (required, select from dropdown)
   - **Rental Duration** * (required, in days)
   - **Rental Rate** * (required, in dollars)
   - **Length** (optional, in minutes)
   - **Replacement Cost** * (required, in dollars)
   - **Rating** (optional, select from dropdown)
   - **Categories** * (required, select multiple checkboxes)
   - **Actors** (optional, select multiple checkboxes)
3. Click **"Create Film"** button
4. Redirected back to films list

#### Edit Film
1. Click **"Edit"** button next to any film in the table
2. Form is pre-filled with current film data
3. Modify fields as needed
4. Click **"Update Film"** button
5. Redirected back to films list

#### Delete Film
1. Click **"Delete"** button next to any film
2. Confirmation dialog appears
3. Confirm deletion
4. Film is removed from database
5. Films list refreshes automatically

### 🏪 Inventory Management (`/inventory`)

**Access:** Click "Inventory" in staff navigation menu

**What you can do:**

#### View Inventory
- See all inventory items in a table
- **Filter by Store**: Select store from dropdown to filter
- Each item shows:
  - Film title
  - Store ID
  - Inventory ID

#### Add Inventory
1. **Select Store**: Choose store from dropdown
2. **Select Film**: Choose film from dropdown
3. **Enter Quantity**: Number of copies to add
4. Click **"Add Inventory"** button
5. Success message displayed
6. Inventory list refreshes automatically

#### Remove Inventory
1. Click **"Remove"** button next to any inventory item
2. Confirmation dialog appears
3. Confirm removal
4. Inventory item is deleted
5. Inventory list refreshes automatically

### 📊 Manage Rentals (`/rentals/manage`)

**Access:** Click "Rentals" in staff navigation menu

**What you see:**
- Table showing ALL rentals across all customers
- For each rental:
  - Rental ID
  - Film title
  - Customer ID
  - Rental date
  - Return date (or empty if not returned)
  - Status badge (Returned/Rented)

**Purpose:**
- View complete rental history
- Monitor which films are currently rented
- Track return status

### 📈 Payment Reports (`/payments/manage`)

**Access:** Click "Reports" in staff navigation menu

**What you see:**

#### Summary Section (Top)
- **Total Revenue**: Sum of all payments
- **Total Payments**: Count of all payment transactions

#### Payments Table
- List of ALL payments from all customers
- For each payment:
  - Payment ID
  - Customer ID
  - Rental ID
  - Amount paid
  - Payment date

**Purpose:**
- Financial reporting
- Revenue tracking
- Payment monitoring

---

## 🔄 Complete User Journey Examples

### Example 1: Customer Rents a Film

1. **Open App** → Home page appears
2. **Click "Get Started"** → Login page
3. **Enter credentials** → Login as CUSTOMER
4. **Auto-redirected to** `/films`
5. **Browse films** → Apply filters if needed
6. **Click "Add to Cart"** on desired film(s)
7. **Cart badge updates** in header (shows count)
8. **Click "Cart"** in navigation → Cart page
9. **Review items** → Click "Proceed to Checkout"
10. **Review order** on checkout page
11. **Click "Complete Checkout"**
12. **Watch status updates** (Processing → Success)
13. **Success!** → Click "View My Rentals"
14. **See rental** in rentals list
15. **Click "Payments"** → See payment transaction

### Example 2: Staff Manages Films

1. **Open App** → Home page
2. **Click "Login"** → Login page
3. **Enter credentials** → Login as STAFF
4. **Auto-redirected to** `/films/manage`
5. **View films list** → Search if needed
6. **Click "Add New Film"**
7. **Fill form** → Select categories, actors, etc.
8. **Click "Create Film"** → Back to list
9. **Click "Edit"** on a film → Modify details
10. **Click "Update Film"** → Changes saved
11. **Click "Inventory"** in menu
12. **Add inventory** → Select store, film, quantity
13. **Click "Add Inventory"** → Copies added
14. **Click "Rentals"** → View all rentals
15. **Click "Reports"** → View revenue statistics

---

## 🎯 Key Navigation Points

### Customer Navigation Menu (After Login):
- **Films** → Browse and search films
- **Cart** → Shopping cart (with item count badge)
- **My Rentals** → View rental history
- **Payments** → View payment history
- **Logout** → Sign out

### Staff Navigation Menu (After Login):
- **Films** → Film management (CRUD)
- **Inventory** → Inventory management
- **Rentals** → View all rentals
- **Reports** → Payment reports and statistics
- **Logout** → Sign out

---

## ⚠️ Important Notes

1. **Authentication Required**: Most pages require login (except home and login)
2. **Role-Based Access**: 
   - Customers can't access staff routes
   - Staff can't access customer routes
   - Guards redirect to login if unauthorized

3. **Cart Behavior**:
   - Cart is frontend-only (localStorage)
   - Persists across browser sessions
   - Cleared automatically after successful checkout
   - Quantity is always 1 per film

4. **Rental Process**:
   - Rentals are created only at checkout
   - Backend resolves inventory automatically
   - Payment is created automatically after rental
   - Cart is cleared after successful checkout

5. **Error Handling**:
   - Errors are displayed in red alert boxes
   - Individual item errors don't stop entire process
   - Check console for detailed error logs

---

## 🚀 Quick Start Checklist

For **Customer**:
- [ ] Login with customer credentials
- [ ] Browse films with filters
- [ ] Add films to cart
- [ ] View cart
- [ ] Complete checkout
- [ ] View rentals
- [ ] View payments

For **Staff**:
- [ ] Login with staff credentials
- [ ] View films list
- [ ] Add a new film
- [ ] Edit an existing film
- [ ] Manage inventory
- [ ] View all rentals
- [ ] View payment reports

---

This completes the full user flow of the Film Rental Store application! 🎬
