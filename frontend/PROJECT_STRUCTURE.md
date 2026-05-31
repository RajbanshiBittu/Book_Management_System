# Project Structure & Architecture

## 📁 Complete Folder Structure

```
frontend/
│
├── 📄 package.json              # Dependencies and scripts
├── 📄 next.config.mjs           # Next.js configuration
├── 📄 jsconfig.json             # JavaScript configuration
├── 📄 eslint.config.mjs         # ESLint configuration
├── 📄 postcss.config.mjs        # PostCSS configuration
├── 📄 tailwind.config.js        # Tailwind CSS configuration (if exists)
├── 📄 globals.css               # Global styles
│
├── 📄 IMPLEMENTATION_SUMMARY.md  # What was implemented
├── 📄 COMPLETION_CHECKLIST.md   # Verification checklist
├── 📄 PROJECT_STRUCTURE.md      # This file
│
├── 📁 app/                      # Next.js App Router
│   │
│   ├── 📄 layout.js             # Root layout (Navbar + Footer)
│   ├── 📄 page.js               # Home page (HeroSection + BookList)
│   ├── 📄 globals.css           # Global styles
│   │
│   ├── 📁 login/
│   │   └── 📄 page.js           # Login page (LoginForm)
│   │
│   ├── 📁 register/
│   │   └── 📄 page.js           # Register page (RegisterForm)
│   │
│   ├── 📁 dashboard/
│   │   └── 📄 page.js           # Dashboard page (DashboardLayout + Stats)
│   │
│   └── 📁 books/
│       ├── 📄 page.js           # Books list (BookTable + Search)
│       ├── 📁 add/
│       │   └── 📄 page.js       # Add book page (BookForm)
│       └── 📁 edit/
│           └── 📁 [id]/
│               └── 📄 page.js   # Edit book page (BookForm + Data fetching)
│
├── 📁 components/               # React components
│   │
│   ├── 📁 ui/                   # Reusable UI components
│   │   ├── 📄 Button.js         # Button component (multiple variants)
│   │   ├── 📄 Input.js          # Input field component
│   │   ├── 📄 Loader.js         # Loading spinner (inline/fullscreen)
│   │   └── 📄 EmptyState.js     # Empty state display
│   │
│   ├── 📁 books/                # Book-related components
│   │   ├── 📄 BookCard.js       # Single book card
│   │   ├── 📄 BookForm.js       # Book form (add/edit)
│   │   └── 📄 BookTable.js      # Books table view
│   │
│   ├── 📁 auth/                 # Authentication components
│   │   ├── 📄 loginForm.js      # Login form
│   │   └── 📄 registerForm.js   # Register form
│   │
│   ├── 📁 layout/               # Layout components
│   │   ├── 📄 Navbar.js         # Global navbar
│   │   ├── 📄 Sidebar.js        # Dashboard sidebar
│   │   ├── 📄 Footer.js         # Global footer
│   │   └── 📄 DashboardLayout.js # Dashboard wrapper
│   │
│   └── 📁 home/                 # Home page components
│       ├── 📄 HeroSection.js    # Landing page banner
│       └── 📄 BookList.js       # Featured books list
│
├── 📁 context/                  # React Context & Providers
│   └── 📄 AuthContext.js        # Authentication context + provider
│
├── 📁 hooks/                    # Custom React hooks
│   ├── 📄 useAuth.js            # Authentication hook
│   └── 📄 useBooks.js           # Books management hook
│
├── 📁 services/                 # API services
│   ├── 📄 api.js                # Axios instance with interceptors
│   ├── 📄 authService.js        # Authentication API functions
│   └── 📄 bookService.js        # Books API functions
│
├── 📁 utils/                    # Utility functions
│   ├── 📄 formatDate.js         # Date formatting utilities
│   ├── 📄 storage.js            # LocalStorage wrapper
│   └── 📄 toast.js              # Toast notification helpers
│
└── 📁 public/                   # Static assets
    └── (images, icons, fonts)
```

## 🏗️ Architecture Layers

### 1. **Page Layer** (/app/)
- Handles routing and URL structure
- Uses DashboardLayout for protected routes
- Directly imports components and services
- Manages page-level state

### 2. **Component Layer** (/components/)
- Reusable, composable components
- Divided into logical groups (ui, books, auth, layout, home)
- Props-based configuration
- No direct routing logic

### 3. **Business Logic Layer** (/context/, /hooks/)
- Authentication state management (AuthContext)
- Custom hooks for specific functionality
- Centralized state access

### 4. **Data Layer** (/services/)
- API communication
- Error handling
- Data transformation
- Request interceptors (auth tokens)

### 5. **Utility Layer** (/utils/)
- Helper functions
- Reusable logic
- No component or API dependencies

## 📊 Data Flow

```
User Interaction
       ↓
Component (Button, Form, etc.)
       ↓
Service Call (bookService, authService)
       ↓
API Request (with axios interceptor)
       ↓
Backend Response
       ↓
Context/State Update (AuthContext)
       ↓
Component Re-render
       ↓
Toast Notification (success/error)
```

## 🔐 Authentication Flow

```
1. User visits /login or /register
   ↓
2. Enters credentials in LoginForm/RegisterForm
   ↓
3. Form submits to authService
   ↓
4. authService calls API.post("/auth/login" or "/auth/register")
   ↓
5. API returns access_token
   ↓
6. Token stored in localStorage
   ↓
7. Axios interceptor adds token to all future requests
   ↓
8. User redirected to /dashboard
   ↓
9. Protected routes can now fetch user data
```

## 📚 Component Relationships

```
Root Layout
├── Navbar (global, auth-aware)
├── Main Content Area ({children})
│   ├── Home
│   │   ├── HeroSection
│   │   └── BookList
│   │       └── BookCard (×N)
│   │
│   ├── Auth Pages (Login, Register)
│   │   ├── LoginForm
│   │   └── RegisterForm
│   │
│   └── Dashboard Pages (via DashboardLayout)
│       ├── Sidebar (menu)
│       ├── Dashboard
│       ├── Books
│       │   ├── BookTable
│       │   └── BookCard (×N)
│       └── Book Forms
│           └── BookForm
│
└── Footer (global)
```

## 🎯 Component Responsibility Matrix

| Component | Responsibility | Used In |
|-----------|----------------|---------|
| Button | Reusable action trigger | All pages, forms |
| Input | Form field capture | Forms |
| Loader | Loading state indicator | List pages |
| EmptyState | No data display | Books, Home |
| BookCard | Single book display | Home, Books |
| BookForm | Book data entry | Add/Edit pages |
| BookTable | Multiple books list | Books page |
| LoginForm | Login credential capture | Login page |
| RegisterForm | Registration form | Register page |
| Navbar | Top navigation + auth | Root layout |
| Sidebar | Menu navigation | Dashboard layout |
| Footer | Information + links | Root layout |
| HeroSection | Landing banner | Home page |
| BookList | Featured books | Home page |

## 🔗 API Integration Points

### Services
- `api.js` - Base Axios instance with auth interceptor
- `authService.js` - Auth endpoints
- `bookService.js` - Book endpoints

### Endpoints Used
```
POST   /auth/login          → Login
POST   /auth/register       → Register
GET    /auth/me             → Get profile
GET    /books               → List books
POST   /books               → Create book
GET    /books/:id           → Get book
PUT    /books/:id           → Update book
DELETE /books/:id           → Delete book
GET    /books/search?q=...  → Search books
```

## 🎨 Styling Strategy

### Tailwind CSS Utilities
- **Colors**: blue, red, green, gray (primary palette)
- **Spacing**: Standard Tailwind spacing scale
- **Responsive**: Mobile-first (sm, md, lg breakpoints)
- **Effects**: Shadows, transitions, animations
- **Forms**: Input styling, validation states

### Component Variants
- **Button Variants**: primary, secondary, danger, success, outline
- **Responsive Layouts**: Grid columns change based on screen size
- **Responsive Navigation**: Sidebar hidden on mobile, visible on md+

## 🚀 Performance Considerations

1. **Code Splitting**: Next.js automatic route-based splitting
2. **Image Optimization**: Future implementation opportunity
3. **Font Loading**: Can be optimized via next/font
4. **API Caching**: Consider SWR or React Query for future
5. **State Management**: Local state for form, Context for auth

## 🔄 State Management Strategy

### Local State (useState)
- Form inputs
- UI toggles
- Loading/error states

### Context (AuthContext)
- User authentication
- Token management
- User profile

### API Services
- Data fetching
- Error handling
- Caching opportunity

## 📦 Dependencies

### Core
- `next` 16.2.6 - React framework
- `react` 19.2.4 - UI library
- `react-dom` 19.2.4 - DOM rendering

### Forms & Validation
- `react-hook-form` 7.76.1 - Form management
- Input validation

### HTTP
- `axios` 1.16.1 - HTTP client
- Request/response interceptors

### UI & Icons
- `lucide-react` 1.17.0 - Icon library
- `react-hot-toast` 2.6.0 - Toast notifications

### Styling
- `tailwindcss` 4 - Utility CSS framework
- `@tailwindcss/postcss` 4 - PostCSS plugin

## 🔧 Development Workflow

1. **Start dev server**: `npm run dev`
2. **Hot reload**: Automatic on file changes
3. **Build**: `npm run build` (production)
4. **Lint**: `npm run lint` (code quality)

## 📝 Notes

- All components are functional components with hooks
- Uses Next.js App Router (not Pages Router)
- No global state management library (Context sufficient)
- All forms use react-hook-form
- All API calls include error handling
- All async operations show loading states
- Responsive design implemented throughout

---

**Last Updated:** May 29, 2026
**Status:** ✅ Complete
