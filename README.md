# Surf Wax Candle Co.

Surf Wax Candle Co. is a fully branded React + Firebase e-commerce storefront for a fictional surf-inspired candle company. The app includes Firebase Authentication, Firestore-backed product/user/order data, full user CRUD, product CRUD through an admin dashboard, cart persistence, checkout, order history, favorites and responsive custom styling.

## Author

Rachel Glenn

---

# !!!IMPORTANT - V.2 UPDATE!!!

This project has been expanded beyond the original Firebase e-commerce assignment to include production-ready deployment, automated testing, continuous integration/continuous deployment (CI/CD), and role-based authorization.

## Live Application

**Production Site:** https://advanced-ecommerce-firebase.vercel.app

The application is automatically deployed through GitHub Actions after all tests and production builds pass successfully.

---

## What's New

### Automated CI/CD Pipeline

This project now includes a complete Continuous Integration / Continuous Deployment pipeline using **Github Actions** and **Vercel**.

Every push to the `main` branch automatically:

1. Installs project dependencies 
2. Runs all Jest unit and integration tests
3. Creates a production build using Vite
4. Deploys the application to Vercel

If any tests or the production build fail, deployment is automatically cancelled.

This ensures only tested, production-ready code is published.

---

### Automated Testing

The project now includes automated testing using **Jest** and **React Testing Library**.

Current test coverage includes:

- ProductCard component rendering
- Cart component behvior
- Cart integration (adding products updates the cart)
- Protected administrator route authorization

These tests run automatically through GitHub Actions before every deployment.

---

### Administrator Authorization

Version 2 introduces role-based authorization for product management.

All newly registered users are automatically created with:

```ts
isAdmin: false
```

The Product Manager dashboard is protected by a dedicated `AdminRoute` component.

Access requires:

- A logged-in Firebase Authentication user
- A Firestore user document containing:

```ts
isAdmin: true
```

Users without administrator privileges receive an Access Denied page if they attempt to manually navigate to `/admin`. 

Additionally, the Admin Dashboard link in the `Footer` component is hidden from non-admin users.

---

## Instructor Notes

To test the Product Manager dashboard:

1. Register a normal account.
2. Open the Firebase Console.
3. Navigate to:

```
Firestore Database
→ users
→ your user document
```

4. Add the following field: 

```
Field: isAdmin
Type: Boolean
Value: true
```

5. Sign out and log back in.

The account will now have access to the Product Manager dashboard.

---

### Why this approach?

Administrator permissions are stored in Firestore rather than hard-coded into the application.

This allows instructors (or anyone cloning this repository) to create their own administrator accounts without modifying any application code while preventing standard users on the hosted Vercel app from accessing product management functionality. 

===

## Project Overview 

This project was built as an advanced e-commerce Firebase application. It replaces Fakestore/API-based data with Firebase Authentication and Firestore collections.

The app allows users to:

- Register and log in with Firebase Authentication
- Create, read, update and delete their user profile
- Browse products stored in Firestore
- View product details
- Add products to a persistent cart
- Merge guest cart items into a user cart on login
- Place an order through checkout
- View recent orders and full order details
- Favorite products
- Re-add previously ordered products from profile/order pages
- Use an admin product dashboard to create, edit and delete products

---

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- React Bootstrap
- Redux Toolkit
- React Query / TanStack Query
- Firebase Authentication
- Firebase Firestore
- CSS3
- Google Fonts
- React Icons

v2:
- Jest
- React Testing Library
- GitHub Actions
- Vercel

---

## Key Highlights

- Full Firebase Authentication integration
- Firestore-backed CRUD operations
- Guest cart merging
- Responsive mobile-friendly design
- Admin product dashboard
- Enhanced UI/UX throughout the app 

v2:
- Role-based administrator authorization
- Automated CI/CD pipeline with GitHub Actions
- Automated deployment to Vercel
- Unit and integration testing with Jest

## Firebase Features Used

### Firebase Authentication

Used for:

- User registration
- User login
- User logout
- Account deletion

### Firestore Database

Used for:

- Users
- Products
- Orders
- User carts
- Favorites

---

## Main Features

### User Authentication

Users can register with an email/password combination. On successful registration, the app creates both:

1. A Firebase Auth user
2. A matching user document in Firestore

Users can log in and log out through Firebase Authentication.

---

### User Management

Users can manage their profile from the profile page.

Supported user CRUD: 

- Create user profile on registration
- Read profile data on profile page and checkout
- Update profile details through edit profile modal
- Delete account through delete confirmation modal

When a user deletes their account, the app deletes:

- Firebase Auth account
- Firestore user profile
- Saved user cart

Order records are intentionally preserved because an e-commerce business would still need access to historical order records even after user account deletion.

---

### Product Management

Products are stored in a Firestore `products` collection.

The product manager dashboard allows product CRUD:

- Add new product
- Edit existing product
- Delete existing product
- Fetch and display all products from Firestore

Product IDs are auto-formatted from product names using a helper function that converts the name to lowercase and replaces spaces with dashes.

Example:

```text
"Golden Hour" --> "golden-hour"
```
---

### Cart Functionality

The cart supports:

- Add to cart
- Remove from cart
- Increase/decrease quantity
- Session storage for guest cart
- Firestore storage for logged-in user cart
- Automatic merging of guest and authenticated user carts upon login

Business logic:

- 20% discount automatically applied when cart has 3 or more items
- Shipping is a $9.95 flat fee unless the order total crosses the $100 threshold 
- Free shipping progress bar displays on cart page, giving users visual feedback and incentive to spend at least $100

---

### Checkout

Checkout includes:

- Login modal if unauthenticated
- Shipping address form
- Saved shipping address option
- Billing address form
- Same-as-shipping billing option
- Optional save billing address checkbox
- Payment method dropdown
- Order review receipt
- Quantity modification before placing order
- Order creation in Firestore
- Confirmation receipt view

---

### Order Management

Orders are stored in Firestore and include:

- User ID
- Confirmation number
- Products ordered
- Quantities
- Shipping address
- Billing address
- Payment method
- Order total
- Creation date

Users can view:

- Recent orders on profile page
- Full order history on orders page
- Individual order details on order details page

---

## Pages

### Public Pages

- `/` - Home page
- `/login` - Login page
- `/register` - Register page
- `/cart` - Cart page
- `/products/:id` - Product details page

### Protected User Pages
- `/checkout` - Checkout page
- `/profile` - User profile page
- `/orders` - Order history page
- `/orders/:id` - Order details page

### Admin/Product Management
- `/admin` - Product manager dashboard

This route is included so the instructor can test product CRUD operations. In a production-level application, I would expand the dashboard with order and user data + analytics and add additional safeguards to ensure only authorized Admin accounts can access the Dashboard routes

## Folder Structure

```text
src/
  app/
    store.ts

  components/
    Footer.tsx
    Navigation.tsx
    OrderReceiptCard.tsx
    ProductCard.tsx
    ProductManagerCard.tsx
    ProtectedRoute.tsx
    SalesBanner.tsx
    TestimonialSlider.tsx

  contexts/
    AuthContext.tsx
    authContextObject.ts
  
  data/
    states.ts

  effects/
    ScrollToTop.tsx

  features/
    cart/
      cartSlice.ts

  hooks/
    useAuth.ts
    useCartSync.ts
    useFavorites.ts

  modals/
    DeleteProductModal.tsx
    DeleteProfileModal.tsx
    EditProfileModal.tsx
    ProductFormModal.tsx

  pages/
    Cart.tsx
    Checkout.tsx
    Home.tsx
    Login.tsx
    Orders.tsx
    OrderDetails.tsx
    ProductDetails.tsx
    ProductManager.tsx
    Profile.tsx
    Register.tsx
  
  seed/
    seed.ts

  services/
    authService.ts
    cartService.ts
    orderService.ts
    productService.ts

  types/
    Order.ts
    Product.ts
    User.ts

  utils/
    cartCalculations.ts
    cartHelpers.ts
    formatters.ts
    productHelpers.ts
```

---

### Firestore Collections

#### users

Stores user profile data.

Example fields:

```ts
UserName {
  firstName: string,
  lastName: string,
}

Address {
  address1: string,
  address2?: string,
  city: string,
  state: string,
  zip: string,
}

{
  uid: string
  email: string
  name: UserName
  shippingAddress: Address
  billingAddress?: Address
  favorites: string[]
  createdAt: Date
}
```

---

#### products

Stores product catalog data.

Example fields:

```ts
  {
    id: string,
    name: string,
    category: string,
    price: number,
    description: string,
    notes: string[],
    image: string,
    graphic: string,
    burnTime: string,
    weight: string,
  }
```

---

#### orders

Stores completed customer orders.

Example fields:


```ts
{
  id?: string,
  userId: string,
  confirmationNumber: string,
  items: CartItem[],
  shippingAddress: Address,
  billingAddress: Address,
  paymentMethod: "vibes",
  total: number,
  createdAt: Date | Timestamp
}
```

---

#### userCarts

Stores saved cart data for logged-in users.

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd advanced-ecommerce-firebase
```

---

### 2. Install dependencies

``` bash
npm install
```

### 3. Create Firebase project

In Firebase Console:

1. Create a new Firebase project
2. Add a web app
3. Enable Firebase Authentication
4. Enable Email/Password authentication
5. Enable Firestore Database

### 4. Add Firebase environment variables

Create a `.env` file in the project root.

```sh
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```
Make sure `.env` is listed in `.gitignore`.

---

## IMPORTANT: Seeding Products

Before running the app for the first time, the products collection needs to be seeded into Firestore.

There are seed functions included in the project.

### First-time setup only:

1. Navigate to `src/main.tsx`.
2. Uncomment the seed function call in `main.tsx`.

```ts
seedProducts()
```

3. Run the app once:

```bash
npm run dev
```

4. Confirm products appear in Firestore.
5. Re-comment the seed function call immediately after the products are created.

This prevents duplicate product seeding every time the app runs.

Do not leave the seed function active permanently.

## Running the Development Server

```bash
npm run dev
```

Open the local URL shown in the terminal.

Usually:

```text
http://localhost:5173
```

---

### Testing the App

#### Authentication

1. Register a new account
2. Confirm the user appears in Firebase Authentication
3. Confirm the user document appears in Firestore
4. Log out 
5. Log back in

---

#### Product CRUD

1. Navigate to the Product Manager
2. Add a new product
3. Edit the product
4. Delete the product
5. Confirm Firestore updates correctly

---

#### Cart

1. Add products as a guest
2. Register or log in
3. Confirm guest cart merges with saved user cart
4. Refresh the page
5. Confirm cart persists

---

#### Checkout

1. Add items to cart
2. Go to checkout
3. Fill in shipping/billing forms
4. Select payment method
5. Place order
6. Confirm order receipt appears
7. Confirm order is stored in Firestore

---

#### Orders

1. Go to Profile
2. View recent orders
3. Go to Orders page
4. Click an order card
5. Confirm order details page displays products and total

---

## Design Notes

Surf Wax Candle Co. uses a custom retro surf-inspired visual identity.

Design features include:
- Custom product images and graphics
- Surf-inspired color palette
- Receipt-style order cards
- Custom logo suite and branded visual motifs
- Post-it style testimonial cards
- Responsive product grids
- Mobile-friendly design across the app

---

## Known Notes

- Firebase Storage is not used in this version because it requires upgrading the Firebase project billing plan.
- Product images are referenced by local asset paths
- Orders are intentionally preserved after account deletion for realistic e-commerce recordkeeping.
- The Product Manager route is available so instructors can test product CRUD functionality.

---

## Assignment Rubric Coverage

### Firebase Setup

- Firebase project created
- App connected to Firebase
- Firebase SDK configured
- Authentication enabled
- Firestore enabled

### Firebase Authentication

- Register with email/password
- Login with email/password
- Logout 
- Firestore user document created on registration

### User Management 

- Create user profile
- Read user profile
- Update user profile
- Delete user profile and Auth account

### Product Management

- Products stored in Firestore
- Products fetched from Firestore
- Products can be created
- Products can be updated
- Products can be deleted

### Order Management

- Orders created in Firestore
- Orders include user ID and cart products
- Order history page displays previous orders
- Order details page displays full order information

---

## Final Notes

This project was built to go beyond the minimum assignment requirements by including realistic e-commerce behavior such as cart persistence, guest-to-user cart merging, order history, profile management, favorites, and admin product management. 

