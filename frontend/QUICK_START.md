# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn
- FastAPI backend running (base URL required)

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
# or
yarn install
```

### 2. Configure Environment
Create a `.env.local` file in the project root:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Replace `http://localhost:8000/api` with your FastAPI backend URL.

### 3. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Project Layout

```
frontend/
├── app/              # Pages (routing)
├── components/       # React components
├── context/         # State management
├── hooks/           # Custom hooks
├── services/        # API calls
├── utils/           # Helper functions
└── public/          # Static files
```

## Key Features Implemented

### ✅ Authentication
- Login page (`/login`)
- Register page (`/register`)
- Auth context for state management
- Token-based API authentication

### ✅ Dashboard
- Dashboard page (`/dashboard`)
- Stats display
- Sidebar navigation (hidden on mobile)

### ✅ Books Management
- Books list (`/books`)
- Search functionality
- Add book (`/books/add`)
- Edit book (`/books/edit/[id]`)
- Delete book with confirmation

### ✅ Home Page
- Hero section with CTAs
- Featured books display
- Quick navigation

## Common Tasks

### Add a New Page
1. Create a new folder in `/app`
2. Add `page.js` file
3. Import components and build UI
4. Next.js automatically handles routing

### Add a New Component
1. Create component in `/components/{category}/`
2. Export as default function
3. Use `"use client"` if it needs interactivity
4. Import and use in pages/other components

### Connect to API Endpoint
1. Add function in `/services/` (e.g., `bookService.js`)
2. Use `API` instance for requests
3. Add error handling and toast notifications
4. Call from component/page using the service

### Add Form Validation
1. Use `useForm` from `react-hook-form`
2. Add validation rules in `register()`
3. Display errors using `formState.errors`
4. See `BookForm.js` for example

## Component Categories

### UI Components (`/components/ui/`)
- Reusable, framework components
- No business logic
- Examples: Button, Input, Loader, EmptyState

### Feature Components (`/components/books/`, `/components/auth/`)
- Domain-specific components
- May have business logic
- Examples: BookCard, BookForm, LoginForm

### Layout Components (`/components/layout/`)
- Page structure components
- Global layout building blocks
- Examples: Navbar, Sidebar, Footer

### Page Components (`/components/home/`)
- Page-specific sections
- Compose multiple feature components
- Examples: HeroSection, BookList

## API Integration

### Making API Calls
```javascript
import API from "@/services/api";

// GET request
const response = await API.get("/books");

// POST request
await API.post("/books", bookData);

// PUT request
await API.put(`/books/${id}`, updatedData);

// DELETE request
await API.delete(`/books/${id}`);
```

### Using Services
```javascript
import bookService from "@/services/bookService";

// Use pre-built functions
const books = await bookService.getAllBooks();
await bookService.createBook(data);
```

## Styling Guide

### Tailwind Classes
- Colors: `bg-blue-600`, `text-red-500`, `border-gray-300`
- Spacing: `p-4`, `m-2`, `gap-3`, `px-6 py-3`
- Responsive: `md:flex`, `lg:grid-cols-3`
- Hover: `hover:bg-blue-700`, `hover:shadow-lg`

### Button Variants
```jsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Delete</Button>
<Button variant="success">Save</Button>
<Button variant="outline">Outline</Button>
```

### Form Validation
```javascript
const { register, handleSubmit, formState: { errors } } = useForm();

<Input
  {...register("email", { required: "Email is required" })}
  error={!!errors.email}
/>
{errors.email && <p className="text-red-600">{errors.email.message}</p>}
```

## Debugging Tips

### Check Console
- Browser dev tools (F12)
- Network tab for API calls
- Console for JavaScript errors

### Common Issues

**API 401 (Unauthorized)**
- Check token in localStorage
- Verify `NEXT_PUBLIC_API_URL` is correct
- Ensure login request returns token

**Component Not Updating**
- Check if component has `"use client"` directive
- Verify state is being updated correctly
- Check useEffect dependencies

**Styling Not Applied**
- Verify Tailwind class syntax
- Check for typos in class names
- Ensure globals.css is imported in layout

**API Not Working**
- Check Network tab in DevTools
- Verify backend is running
- Check CORS headers if different origin
- Verify request payload format

## Build & Deployment

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
npm run start
```

### Deploy to Vercel
1. Connect GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with automatic CI/CD

## Useful Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint

# Clean
rm -rf .next         # Clear Next.js cache
rm -rf node_modules  # Clear dependencies (then npm install)
```

## File Structure Reference

```
/app                     # Pages and layouts
  /login                 # Login page
  /register              # Register page
  /dashboard             # Dashboard page
  /books                 # Books management pages
    /add                 # Add book page
    /edit/[id]           # Edit book page
  page.js                # Home page
  layout.js              # Root layout

/components              # React components
  /ui                    # Generic UI components
  /books                 # Book-related components
  /auth                  # Auth-related components
  /layout                # Layout components
  /home                  # Home page components

/context                 # React contexts
  AuthContext.js         # Authentication state

/hooks                   # Custom React hooks
  useAuth.js             # Auth hook
  useBooks.js            # Books hook

/services                # API services
  api.js                 # Axios instance
  authService.js         # Auth API
  bookService.js         # Books API

/utils                   # Utility functions
  formatDate.js          # Date formatting
  storage.js             # LocalStorage wrapper
  toast.js               # Toast helpers
```

## Key Concepts

### Client Components (`"use client"`)
- Used for interactive components
- Can use hooks and browser APIs
- Examples: forms, buttons, search bars

### Server Components
- Default in Next.js App Router
- Better for data fetching and SEO
- Can't use hooks directly

### API Routes
- Not used in this project (backend handles APIs)
- Could be added in `/app/api/` if needed

### Image Optimization
- Use `next/image` for images
- Automatic optimization and lazy loading
- Not extensively used in current project

## Support & Documentation

- Next.js Docs: https://nextjs.org/docs
- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- React Hook Form: https://react-hook-form.com
- Axios: https://axios-http.com

## Next Steps

1. ✅ Set up environment variables
2. ✅ Start development server
3. ✅ Test authentication flow
4. ✅ Test CRUD operations
5. ✅ Deploy to production

---

**Last Updated:** May 29, 2026
**Version:** 1.0.0
