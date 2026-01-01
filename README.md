# Film Rental Store

A modern Angular application for managing a film rental store, built with Angular 21, Tailwind CSS, and Spring Boot backend.

## Features

### Customer Features
- 🔐 **Authentication**: Secure login with role-based access
- 🎬 **Film Browsing**: Browse films with advanced filters (Title, Actor, Category, Language, Rating, Year, Price)
- 🛒 **Shopping Cart**: Frontend-only cart management with localStorage persistence
- 💳 **Checkout & Rental**: Seamless rental creation and payment processing
- 📋 **My Rentals**: View rental history and status
- 💰 **Payments**: View payment history

### Staff Features
- 🎞️ **Film Management**: Full CRUD operations for films (Create, Read, Update, Delete)
- 🏪 **Inventory Management**: Manage inventory per store, add/remove copies
- 📊 **Rental Management**: View all rentals across all customers
- 📈 **Payment Reports**: View all payments with revenue statistics

## Tech Stack

- **Frontend**: Angular 21 with standalone components
- **Styling**: Tailwind CSS 4
- **State Management**: RxJS Observables
- **Routing**: Angular Router with guards
- **Backend**: Spring Boot REST API (separate repository)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Angular CLI 21+
- Backend API running on `http://localhost:8080`

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd filmrental
```

2. Install dependencies
```bash
npm install
```

3. Configure API URL (optional)

Edit `src/environments/environment.ts` to change the API URL:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api' // Your backend API URL
};
```

4. Start development server
```bash
npm start
```

The application will be available at `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── components/      # Shared components (header, etc.)
│   │   ├── constants/       # API endpoints, storage keys
│   │   ├── directives/      # Custom directives (hasRole)
│   │   ├── guards/          # Route guards (auth, role)
│   │   ├── interceptors/    # HTTP interceptors (auth)
│   │   ├── models/          # TypeScript interfaces
│   │   └── services/        # Core services (auth, film, cart, etc.)
│   └── features/
│       ├── auth/            # Authentication (login)
│       ├── films/           # Film browsing & management
│       ├── cart/            # Shopping cart
│       ├── checkout/        # Checkout process
│       ├── rentals/         # Rental views
│       ├── payments/        # Payment views
│       └── inventory/       # Inventory management
└── environments/            # Environment configuration
```

## API Integration

The application expects a Spring Boot backend with the following endpoints:

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Films
- `GET /api/films` - Get films with filters (paginated)
- `GET /api/films/:id` - Get film by ID
- `POST /api/films` - Create film (staff)
- `PUT /api/films/:id` - Update film (staff)
- `DELETE /api/films/:id` - Delete film (staff)
- `GET /api/actors` - Get all actors
- `GET /api/categories` - Get all categories
- `GET /api/languages` - Get all languages

### Rentals
- `POST /api/rentals` - Create rental
- `GET /api/rentals/customer/:customerId` - Get customer rentals
- `GET /api/rentals` - Get all rentals (staff)

### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments/customer/:customerId` - Get customer payments
- `GET /api/payments` - Get all payments (staff)

### Inventory
- `GET /api/inventory` - Get all inventory
- `GET /api/inventory/store/:storeId` - Get inventory by store
- `POST /api/inventory` - Create inventory
- `DELETE /api/inventory/:id` - Delete inventory
- `GET /api/stores` - Get all stores

## Environment Configuration

### Development
Edit `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### Production
Edit `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api-domain.com/api'
};
```

## Key Concepts

### Role-Based Access
- **CUSTOMER**: Can browse films, manage cart, create rentals, view own rentals/payments
- **STAFF**: Can manage films, inventory, view all rentals and payments

### Cart Management
- Cart is frontend-only (stored in localStorage)
- No backend entity for cart
- Quantity is always 1 per film

### Rental Flow
1. Customer adds films to cart (frontend only)
2. At checkout, rentals are created via backend API
3. Backend resolves available inventory
4. Payment is created for each rental
5. Cart is cleared after successful checkout

### Domain Rules
- Film → Inventory → Rental (correct relationship)
- Film is NOT rented directly
- Rental MUST reference inventory_id
- Availability is derived from Inventory count

## Development

### Run Tests
```bash
npm test
```

### Code Formatting
The project uses Prettier for code formatting. Format code with:
```bash
npx prettier --write "src/**/*.{ts,html,css}"
```

## Troubleshooting

### API Connection Issues
- Ensure backend is running on the configured port
- Check CORS configuration on backend
- Verify API URL in `environment.ts`

### Build Errors
- Clear `.angular/cache` directory
- Delete `node_modules` and reinstall: `npm install`
- Check Node.js version (requires 18+)

## License

[Your License Here]

## Contributing

[Your Contributing Guidelines Here]