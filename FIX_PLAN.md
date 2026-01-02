# Backend-Frontend Compatibility Fix Plan

**Priority Order:** Critical → High → Medium → Low

---

## 🔴 CRITICAL PRIORITY (Application Won't Work Without These)

### 1. Implement Authentication System

**Problem:** Frontend expects `/api/auth/login` but backend has no authentication controller.

**Solution:** Create authentication endpoints in backend.

#### Backend Changes Required:

**1.1 Create AuthController.java**
```java
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        // Validate email/password
        // Check if user exists in Customer or Staff table
        // Determine role (CUSTOMER or STAFF)
        // Generate JWT token (or simple token)
        // Return LoginResponse with token, role, userId, email
    }
    
    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpServletRequest request) {
        // Invalidate token (if using session-based)
        // Or just return success (if using stateless JWT)
        return ResponseEntity.ok("Logged out successfully");
    }
}
```

**1.2 Create DTOs:**
```java
// LoginRequest.java
public class LoginRequest {
    private String email;
    private String password;
}

// LoginResponse.java
public class LoginResponse {
    private String token;
    private String role;  // "CUSTOMER" or "STAFF"
    private Long userId;
    private String email;
}
```

**1.3 Create AuthService:**
- Validate credentials against Customer/Staff tables
- Determine role based on which table the user is in
- Generate token (JWT recommended, or simple UUID for now)
- Return LoginResponse

**Files to Create:**
- `controller/AuthController.java`
- `dto/LoginRequest.java`
- `dto/LoginResponse.java`
- `service/AuthService.java`

**Estimated Effort:** 2-3 hours

---

### 2. Fix Film Listing with Query Parameters & Pagination

**Problem:** Frontend sends query parameters (`?title=...&actorId=...`) but backend only supports path variables. Frontend expects paginated response.

**Solution:** Modify `GET /api/films` to support query parameters and pagination.

#### Backend Changes Required:

**2.1 Update FilmController.java:**
```java
@GetMapping
public ResponseEntity<Page<FilmDto>> getAllFilms(
    @RequestParam(required = false) String title,
    @RequestParam(required = false) Integer actorId,
    @RequestParam(required = false) Integer categoryId,
    @RequestParam(required = false) Long languageId,
    @RequestParam(required = false) String rating,
    @RequestParam(required = false) Integer releaseYear,
    @RequestParam(required = false) Double minPrice,
    @RequestParam(required = false) Double maxPrice,
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
) {
    // Build filter criteria
    // Call service with pagination
    // Return Page<FilmDto>
}
```

**2.2 Update FilmService:**
- Add method to filter films by multiple criteria
- Use Spring Data `Pageable` for pagination
- Return `Page<FilmDto>`

**Files to Modify:**
- `controller/FilmController.java` (update existing `@GetMapping` method)
- `service/FilmService.java` (add filtering and pagination logic)
- `repository/FilmRepository.java` (add custom query methods if needed)

**Estimated Effort:** 3-4 hours

---

### 3. Fix Payment Endpoint Path Mismatch

**Problem:** Frontend uses `/api/payments` (plural) but backend uses `/api/payment` (singular).

**Solution:** Change backend base path to match frontend.

#### Backend Changes Required:

**3.1 Update PaymentController.java:**
```java
@RestController
@RequestMapping("/api/payments")  // Change from "/api/payment"
public class PaymentController {
    // ... existing code
}
```

**3.2 Update all endpoints:**
- Change `PUT /api/payment/add` to `POST /api/payments` (also fix HTTP method)
- Update all other endpoints to use `/api/payments` base

**Files to Modify:**
- `controller/PaymentController.java`

**Estimated Effort:** 15 minutes

---

## 🟠 HIGH PRIORITY (Major Features Broken)

### 4. Add Film by ID Endpoint

**Problem:** Frontend expects `GET /api/films/{id}` but backend doesn't have it.

**Solution:** Add endpoint to get film by ID.

#### Backend Changes Required:

**4.1 Add to FilmController.java:**
```java
@GetMapping("/{id}")
public ResponseEntity<FilmDto> getFilmById(@PathVariable Integer id) 
    throws ResourceNotFoundException {
    FilmDto film = filmService.getFilmById(id);
    if (film == null) {
        throw new ResourceNotFoundException("Film with ID " + id + " not found");
    }
    return ResponseEntity.ok(film);
}
```

**4.2 Add to FilmService:**
```java
public FilmDto getFilmById(Integer id) {
    // Fetch film from repository
    // Convert to DTO
    // Return
}
```

**Files to Modify:**
- `controller/FilmController.java` (add new method)
- `service/FilmService.java` (add new method)

**Estimated Effort:** 30 minutes

---

### 5. Add Get All Actors Endpoint

**Problem:** Frontend expects `GET /api/actors` but backend only has filtered endpoints.

**Solution:** Add endpoint to get all actors.

#### Backend Changes Required:

**5.1 Add to ActorController.java:**
```java
@GetMapping
public ResponseEntity<List<ActorDto>> getAllActors() {
    List<ActorDto> actors = actorService.getAllActors();
    return ResponseEntity.ok(actors);
}
```

**5.2 Add to ActorService:**
```java
public List<ActorDto> getAllActors() {
    // Fetch all actors from repository
    // Convert to DTOs
    // Return
}
```

**Files to Modify:**
- `controller/ActorController.java` (add new method)
- `service/ActorService.java` (add new method)

**Estimated Effort:** 30 minutes

---

### 6. Add Get All Categories Endpoint

**Problem:** Frontend expects `GET /api/categories` but backend only has POST.

**Solution:** Add GET endpoint.

#### Backend Changes Required:

**6.1 Update CategoryController.java:**
```java
@GetMapping
public ResponseEntity<List<Category>> getAllCategories() {
    List<Category> categories = categoryService.getAllCategories();
    return ResponseEntity.ok(categories);
}
```

**6.2 Add to CategoryService:**
```java
public List<Category> getAllCategories() {
    // Fetch all categories from repository
    // Return
}
```

**Files to Modify:**
- `controller/CategoryController.java` (add new method)
- `service/CategoryService.java` (add new method)

**Estimated Effort:** 30 minutes

---

### 7. Add Get All Languages Endpoint

**Problem:** Frontend expects `GET /api/languages` but backend only has POST.

**Solution:** Add GET endpoint.

#### Backend Changes Required:

**7.1 Update LanguageController.java:**
```java
@GetMapping
public ResponseEntity<List<Language>> getAllLanguages() {
    List<Language> languages = languageService.getAllLanguages();
    return ResponseEntity.ok(languages);
}
```

**7.2 Add to LanguageService:**
```java
public List<Language> getAllLanguages() {
    // Fetch all languages from repository
    // Return
}
```

**Files to Modify:**
- `controller/LanguageController.java` (add new method)
- `service/LanguageService.java` (add new method)

**Estimated Effort:** 30 minutes

---

### 8. Add Customer Payments Endpoint

**Problem:** Frontend expects `GET /api/payments/customer/{customerId}` but backend doesn't have it.

**Solution:** Add endpoint to get payments by customer.

#### Backend Changes Required:

**8.1 Add to PaymentController.java:**
```java
@GetMapping("/customer/{customerId}")
public ResponseEntity<List<PaymentDTO>> getPaymentsByCustomer(
    @PathVariable Long customerId
) throws ResourceNotFoundException {
    List<PaymentDTO> payments = paymentService.getPaymentsByCustomerId(customerId);
    return ResponseEntity.ok(payments);
}
```

**8.2 Add to PaymentService:**
```java
public List<PaymentDTO> getPaymentsByCustomerId(Long customerId) {
    // Fetch payments by customer ID
    // Convert to DTOs
    // Return
}
```

**Files to Modify:**
- `controller/PaymentController.java` (add new method)
- `service/PaymentService.java` (add new method)

**Estimated Effort:** 30 minutes

---

## 🟡 MEDIUM PRIORITY (Minor Features Broken)

### 9. Fix Film Create/Update/Delete Endpoints

**Problem:** 
- Frontend expects `POST /api/films` but backend has `POST /api/films/post`
- Frontend expects `PUT /api/films/{id}` but backend has multiple specific update endpoints
- Frontend expects `DELETE /api/films/{id}` but backend doesn't have it

**Solution:** Standardize to REST conventions.

#### Backend Changes Required:

**9.1 Update FilmController.java:**
```java
// Change from POST /api/films/post to POST /api/films
@PostMapping
public ResponseEntity<FilmDto> createFilm(@Valid @RequestBody FilmDto filmDTO) {
    FilmDto created = filmService.addFilm(filmDTO);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
}

// Add unified update endpoint
@PutMapping("/{id}")
public ResponseEntity<FilmDto> updateFilm(
    @PathVariable Integer id,
    @RequestBody FilmDto filmDTO
) throws ResourceNotFoundException {
    FilmDto updated = filmService.updateFilm(id, filmDTO);
    return ResponseEntity.ok(updated);
}

// Add delete endpoint
@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteFilm(@PathVariable Integer id) 
    throws ResourceNotFoundException {
    filmService.deleteFilm(id);
    return ResponseEntity.noContent().build();
}
```

**Files to Modify:**
- `controller/FilmController.java`
- `service/FilmService.java` (add updateFilm and deleteFilm methods)

**Estimated Effort:** 1-2 hours

---

### 10. Fix Rental Endpoints

**Problem:**
- Frontend expects `POST /api/rentals` but backend has `POST /api/rentals/add`
- Frontend expects `GET /api/rentals` (all rentals) but backend doesn't have it
- Frontend expects `GET /api/rentals/{id}` but backend doesn't have it

**Solution:** Standardize endpoints.

#### Backend Changes Required:

**10.1 Update RentalController.java:**
```java
// Change from POST /api/rentals/add to POST /api/rentals
@PostMapping
public ResponseEntity<RentalDto> createRental(@RequestBody RentalDto rentalDTO) {
    RentalDto created = rentalService.addRental(rentalDTO);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
}

// Add get all rentals
@GetMapping
public ResponseEntity<List<RentalDto>> getAllRentals() {
    List<RentalDto> rentals = rentalService.getAllRentals();
    return ResponseEntity.ok(rentals);
}

// Add get rental by ID
@GetMapping("/{id}")
public ResponseEntity<RentalDto> getRentalById(@PathVariable Long id) 
    throws ResourceNotFoundException {
    RentalDto rental = rentalService.getRentalById(id);
    return ResponseEntity.ok(rental);
}
```

**Files to Modify:**
- `controller/RentalController.java`
- `service/RentalService.java` (add getAllRentals and getRentalById methods)

**Estimated Effort:** 1 hour

---

### 11. Fix Payment Endpoints (Additional)

**Problem:**
- Frontend expects `GET /api/payments` (all payments) but backend doesn't have it
- Frontend expects `GET /api/payments/{id}` but backend doesn't have it
- Frontend expects `POST /api/payments` but backend uses `PUT /api/payment/add`

**Solution:** Add missing endpoints and fix HTTP method.

#### Backend Changes Required:

**11.1 Update PaymentController.java:**
```java
// Change from PUT /api/payment/add to POST /api/payments
@PostMapping
public ResponseEntity<PaymentDTO> createPayment(@RequestBody PaymentDTO paymentDTO) 
    throws InvalidInputException {
    if (paymentDTO.getAmount() <= 0) {
        throw new InvalidInputException("Payment amount must be greater than zero.");
    }
    PaymentDTO created = paymentService.addPayment(paymentDTO);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
}

// Add get all payments
@GetMapping
public ResponseEntity<List<PaymentDTO>> getAllPayments() {
    List<PaymentDTO> payments = paymentService.getAllPayments();
    return ResponseEntity.ok(payments);
}

// Add get payment by ID
@GetMapping("/{id}")
public ResponseEntity<PaymentDTO> getPaymentById(@PathVariable Long id) 
    throws ResourceNotFoundException {
    PaymentDTO payment = paymentService.getPaymentById(id);
    return ResponseEntity.ok(payment);
}
```

**Files to Modify:**
- `controller/PaymentController.java` (already updating in #3, add these methods)
- `service/PaymentService.java` (add getAllPayments and getPaymentById methods)

**Estimated Effort:** 1 hour

---

### 12. Fix Inventory Endpoints

**Problem:**
- Frontend expects `GET /api/inventory` but backend has `GET /api/inventory/films`
- Frontend expects `GET /api/inventory/{id}` but backend doesn't have it
- Frontend expects `DELETE /api/inventory/{id}` but backend doesn't have it

**Solution:** Add missing endpoints and fix path.

#### Backend Changes Required:

**12.1 Update InventoryController.java:**
```java
// Change from GET /api/inventory/films to GET /api/inventory
@GetMapping
public List<InventoryDTO> getAllFilmInventories() {
    return inventoryService.getAllFilmInventories();
}

// Add get inventory by ID
@GetMapping("/{id}")
public ResponseEntity<InventoryDTO> getInventoryById(@PathVariable Long id) 
    throws ResourceNotFoundException {
    InventoryDTO inventory = inventoryService.getInventoryById(id);
    return ResponseEntity.ok(inventory);
}

// Add delete inventory
@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteInventory(@PathVariable Long id) 
    throws ResourceNotFoundException {
    inventoryService.deleteInventory(id);
    return ResponseEntity.noContent().build();
}
```

**Files to Modify:**
- `controller/InventoryController.java`
- `service/InventoryService.java` (add getInventoryById and deleteInventory methods)

**Estimated Effort:** 1 hour

---

### 13. Fix Store Endpoints

**Problem:**
- Frontend expects `GET /api/stores` but backend has `GET /api/stores/all`
- Frontend expects `GET /api/stores/{id}` but backend doesn't have it

**Solution:** Standardize endpoints.

#### Backend Changes Required:

**13.1 Update StoreController.java:**
```java
// Change from GET /api/stores/all to GET /api/stores
@GetMapping
public List<Store> getAllStores() {
    return storeService.getAllStores();
}

// Add get store by ID
@GetMapping("/{id}")
public ResponseEntity<StoreDto> getStoreById(@PathVariable Long id) 
    throws ResourceNotFoundException {
    StoreDto store = storeService.getStoreById(id);
    return ResponseEntity.ok(store);
}
```

**Files to Modify:**
- `controller/StoreController.java`
- `service/StoreService.java` (add getStoreById method)

**Estimated Effort:** 30 minutes

---

## 🔵 LOW PRIORITY (Enhancements)

### 14. Fix Request/Response Structure Mismatches

**Problem:** DTOs don't match frontend model expectations (nested objects, field types).

**Solution:** Enhance DTOs to include nested data.

#### Backend Changes Required:

**14.1 Update FilmDto to include nested objects:**
```java
public class FilmDto {
    // ... existing fields
    private LanguageDto language;  // Add nested language
    private List<CategoryDto> categories;  // Add nested categories
    private List<ActorDto> actors;  // Add nested actors
    private Integer availableInventory;  // Add derived field
}
```

**14.2 Update RentalDto to include nested objects:**
```java
public class RentalDto {
    // ... existing fields
    private InventoryDto inventory;  // Add nested inventory
    private CustomerDto customer;  // Add nested customer
    private FilmDto film;  // Add nested film
}
```

**14.3 Fix rating field type:**
- Backend uses `Integer` for rating, frontend expects `String` (G, PG, PG-13, R, NC-17)
- Either change backend to String, or add conversion logic

**Files to Modify:**
- `dto/FilmDto.java`
- `dto/RentalDto.java`
- `dto/PaymentDTO.java`
- `service/*Service.java` (update mapping logic)

**Estimated Effort:** 2-3 hours

---

### 15. Fix Rental Request Structure

**Problem:** Frontend sends `filmId` and expects backend to resolve `inventoryId`, but backend expects `inventoryId` directly.

**Solution:** Update backend to accept `filmId` and resolve inventory.

#### Backend Changes Required:

**15.1 Create new DTO for rental creation:**
```java
public class CreateRentalRequest {
    private Integer filmId;
    private Long customerId;
    private Long storeId;  // Optional
}
```

**15.2 Update RentalController:**
```java
@PostMapping
public ResponseEntity<RentalDto> createRental(
    @RequestBody CreateRentalRequest request
) {
    // Resolve available inventory from filmId and storeId
    // Create rental with resolved inventoryId
    // Return RentalDto
}
```

**Files to Modify:**
- `controller/RentalController.java`
- `dto/CreateRentalRequest.java` (new file)
- `service/RentalService.java` (update logic)

**Estimated Effort:** 1-2 hours

---

## 📋 Implementation Checklist

### Phase 1: Critical (Must Do First)
- [ ] 1. Implement Authentication System
- [ ] 2. Fix Film Listing with Query Parameters & Pagination
- [ ] 3. Fix Payment Endpoint Path Mismatch

### Phase 2: High Priority
- [ ] 4. Add Film by ID Endpoint
- [ ] 5. Add Get All Actors Endpoint
- [ ] 6. Add Get All Categories Endpoint
- [ ] 7. Add Get All Languages Endpoint
- [ ] 8. Add Customer Payments Endpoint

### Phase 3: Medium Priority
- [ ] 9. Fix Film Create/Update/Delete Endpoints
- [ ] 10. Fix Rental Endpoints
- [ ] 11. Fix Payment Endpoints (Additional)
- [ ] 12. Fix Inventory Endpoints
- [ ] 13. Fix Store Endpoints

### Phase 4: Low Priority (Enhancements)
- [ ] 14. Fix Request/Response Structure Mismatches
- [ ] 15. Fix Rental Request Structure

---

## 🎯 Quick Win Strategy

If you want to get the application working quickly, focus on these 3 fixes first:

1. **Authentication** (2-3 hours) - Unblocks all protected routes
2. **Film Listing** (3-4 hours) - Makes film browsing work
3. **Payment Path** (15 minutes) - Fixes payment endpoints

**Total Quick Win Time: ~6-8 hours**

After these, the application should be functional enough for basic testing.

---

## 📝 Notes

- All fixes are **backend changes only** (no frontend changes needed)
- Keep existing endpoints for backward compatibility if needed (or deprecate them)
- Test each fix individually before moving to the next
- Consider adding integration tests for new endpoints

---

**Would you like me to implement any of these fixes?**

