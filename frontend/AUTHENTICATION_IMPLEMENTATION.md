# Authentication-Aware Navbar Implementation

## Overview
This document describes the complete authentication-aware navbar implementation for the Book Management System. The implementation uses HTTP-only cookies for session management and integrates seamlessly with the existing backend API.

---

## Architecture

### 1. Authentication Flow

```
User → Frontend App
  ↓
[layout.js wraps with AuthProvider]
  ↓
[AuthContext initializes on mount]
  ↓
GET /api/auth/profile (with HTTP-only cookie)
  ↓
├─ If valid: Set isAuthenticated=true, user={data}
└─ If invalid: Set isAuthenticated=false, user=null
  ↓
[Navbar renders with appropriate UI]
```

### 2. Component Integration Map

```
app/layout.js (Root)
│
├─ AuthProvider (context)
│  │
│  ├─ Navbar (AUTHENTICATION-AWARE)
│  │  │
│  │  ├─ Logo
│  │  ├─ Desktop Navigation
│  │  │  ├─ Auth Page: Show Sign In/Create Account toggle
│  │  │  ├─ Not Authenticated: Show Sign In + Get Started buttons
│  │  │  ├─ Authenticated: Show Home, Dashboard, Books links + User info + Logout
│  │  │  └─ Loading: Show placeholder loaders
│  │  │
│  │  └─ Mobile Navigation
│  │     ├─ Menu button (authenticated only)
│  │     ├─ Quick buttons (unauthenticated)
│  │     └─ Dropdown menu (authenticated)
│  │
│  ├─ Router outlet (page content)
│  │  └─ Protected by middleware.js
│  │
│  └─ Footer
│
├─ Toaster (react-hot-toast)
└─ Router (Next.js App Router)
```

---

## Key Features

### 1. Unauthenticated State
**Displayed Elements:**
- Logo with text (BookHub)
- "Sign In" button (outline variant) → Links to `/login`
- "Get Started" button (primary variant) → Links to `/register`

**Hidden Elements:**
- Dashboard/Books navigation
- User information
- Logout button
- Mobile menu

**Mobile Behavior:**
- Shows compact Sign In/Get Started buttons
- No hamburger menu (menu only shows when authenticated)

### 2. Authenticated State
**Displayed Elements:**
- Logo with text (BookHub)
- Home navigation link
- Dashboard navigation link
- Books navigation link
- User name and email display
- "Sign out" button (danger variant with LogOut icon)
- Mobile hamburger menu (when authenticated)

**Hidden Elements:**
- Sign In button
- Get Started button

**Mobile Behavior:**
- Hamburger menu button shows
- Clicking menu opens dropdown with:
  - Home, Dashboard, Books links
  - User name/email info section
  - Sign out button (red background)

### 3. Loading State
**During Initial Auth Check:**
- Shows placeholder skeleton loaders (prevent flickering)
- No authentication-related buttons visible
- User interaction prevented until loading complete

### 4. Auth Page State
**On `/login` or `/register` pages:**
- Shows logo
- Single toggle button: "Create Account" (on login page) or "Sign In" (on register page)
- All other navigation hidden
- Mobile shows Sign In/Get Started buttons

---

## Component: Navbar.js

### Props
None - uses `useAuth()` hook from AuthContext

### State
- `pathname` - Current route
- `router` - Next.js router for navigation
- `isAuthenticated` - Auth status from AuthContext
- `logout` - Logout function from AuthContext
- `user` - Current user object from AuthContext
- `loading` - Loading state from AuthContext
- `isAuthPage` - Boolean, true if on /login or /register
- `mobileMenuOpen` - Boolean, tracks mobile menu visibility
- `isLoggingOut` - Boolean, tracks logout in-progress state

### Functions

#### handleLogout()
```javascript
const handleLogout = async () => {
  try {
    setIsLoggingOut(true);                    // Disable button, show spinner
    await logout();                           // Call AuthContext logout
    setMobileMenuOpen(false);                 // Close mobile menu
    toast.success("Logged out successfully"); // Show success
    router.push("/");                         // Redirect to home
  } catch (error) {
    console.error("Logout failed:", error);
    toast.error("Failed to logout. Please try again.");
    setIsLoggingOut(false);                   // Re-enable button
  }
};
```

#### handleMobileNavClick()
```javascript
const handleMobileNavClick = () => {
  setMobileMenuOpen(false); // Close menu when link clicked
};
```

### Rendering Logic

**Desktop Navigation** (hidden on `md` breakpoint and down):
1. If on auth page → Show toggle button
2. Else if authenticated → Show nav links + user info + logout
3. Else if loading → Show skeleton loaders
4. Else → Show Sign In + Get Started

**Mobile Menu** (hidden on `md` breakpoint and up):
1. If on auth page → Skip menu
2. Else if authenticated → Show hamburger button + dropdown menu
3. Else if not auth page → Show Sign In + Get Started buttons

---

## Authentication State Management

### AuthContext.js Flow

#### On App Mount
```
1. useEffect hook runs
2. Call: GET /api/auth/profile (with HTTP-only cookie)
3a. If successful (200):
    - Extract user data from response
    - Set: user = data
    - Set: isAuthenticated = true
3b. If fails (401/error):
    - Set: isAuthenticated = false
    - Set: user = null
4. Finally: Set loading = false
```

#### On Login
```
1. User submits login form
2. Call: POST /api/auth/login { email, password }
3. Backend sets HTTP-only cookie (automatically)
4. LoginForm calls: GET /api/auth/profile
5. AuthContext updates:
   - user = profile data
   - isAuthenticated = true
6. Navbar detects state change, re-renders
7. Router redirects to /dashboard
```

#### On Logout
```
1. User clicks logout button in Navbar
2. Navbar calls: await logout()
3. AuthContext logout():
   a. Try: POST /api/auth/logout (backend deletes cookie)
   b. Finally: Clear local state
      - user = null
      - isAuthenticated = false
4. Navbar detects state change, re-renders
5. Navbar calls: router.push("/")
6. Show success toast
```

#### On Page Refresh
```
1. Browser refreshes
2. App re-mounts
3. AuthContext useEffect runs
4. Call: GET /api/auth/profile (with HTTP-only cookie)
5. If cookie still valid:
   - Restore auth state (user + isAuthenticated)
6. If cookie expired/invalid:
   - Clear state (isAuthenticated=false)
```

---

## API Integration

### Endpoints Used

| Endpoint | Method | Purpose | Cookie Behavior |
|----------|--------|---------|-----------------|
| `/api/auth/login` | POST | Authenticate user | Backend sets HTTP-only cookie |
| `/api/auth/logout` | POST | End session | Backend deletes HTTP-only cookie |
| `/api/auth/profile` | GET | Get current user | Backend validates cookie |
| `/api/auth/register` | POST | Create account | No cookie (user redirects to login) |
| `/api/books` | GET | Get books | Protected by middleware + cookie |
| `/api/books/:id` | PUT/DELETE | Modify books | Protected by middleware + cookie |

### Cookie Handling
- **Set by**: Backend `/api/auth/login` endpoint
- **Sent with**: All requests (Axios `withCredentials: true`)
- **Deleted by**: Backend `/api/auth/logout` endpoint
- **Validated by**: Middleware `/api/auth/profile` call
- **Storage**: Browser automatically (HTTP-only, secure)

---

## Middleware Protection

### File: `frontend/middleware.js`

**Protected Routes:**
- `/dashboard`
- `/books`
- `/books/add`
- `/books/edit/*`

**On Protected Route Access:**
```
1. Middleware intercepts request
2. Call: GET /api/auth/profile (with credentials: "include")
3. If successful (200):
   - Allow request (NextResponse.next())
4. If fails (401/error):
   - Redirect to /login
```

---

## Error Handling

### Logout Errors
If logout API fails:
1. Local state still clears (user=null, isAuthenticated=false)
2. Error toast shows: "Failed to logout. Please try again."
3. Logout button re-enables for retry
4. No redirect to prevent loss of state

### Login Errors
1. Form validation errors show inline
2. API errors show as toast notifications
3. User stays on login page for retry
4. Helpful error messages from backend

### Profile Fetch Errors (AuthContext)
1. Silent failure (no toast)
2. Assumes not authenticated
3. Shows Sign In/Get Started buttons
4. User can click Sign In to retry

---

## User Experience Flow

### First-Time User
```
1. Visit site
2. Homepage loads (not authenticated)
3. Navbar shows: Sign In + Get Started buttons
4. Click "Get Started"
5. Navigate to /register
6. Fill register form
7. Submit → API call → Redirect to /login
8. Fill login form
9. Submit → API call → Backend sets cookie
10. Navbar detects isAuthenticated=true
11. Navbar shows: Home, Dashboard, Books + Logout
12. Redirect to /dashboard
```

### Returning User
```
1. Visit site (has valid cookie from previous session)
2. App mounts → AuthContext checks /api/auth/profile
3. Cookie valid → Restores user data
4. Navbar shows: Home, Dashboard, Books + Logout
5. Can navigate directly to /dashboard
6. Click logout
7. Navbar shows: Sign In + Get Started
8. Redirect to home
```

### Invalid Cookie/Session Expired
```
1. User has expired cookie
2. Visit /books (protected)
3. Middleware calls /api/auth/profile
4. Cookie invalid (401 response)
5. Middleware redirects to /login
6. User must log in again
```

---

## Security Considerations

### HTTP-Only Cookies
- ✅ Not accessible via JavaScript (XSS protection)
- ✅ Automatically sent with every request
- ✅ Secure flag prevents transmission over HTTP
- ✅ SameSite attribute prevents CSRF

### CORS Configuration
- ✅ Backend allows `http://localhost:3000`
- ✅ `withCredentials: true` enables cookie inclusion
- ✅ All authentication-sensitive requests are POST

### Session Management
- ✅ Token expires after 24 hours
- ✅ Invalid tokens return 401 (unauthorized)
- ✅ Middleware checks token on protected routes
- ✅ Logout clears session server-side

### No XSS Risk
- ✅ Token never stored in localStorage
- ✅ Token never in JavaScript (HTTP-only)
- ✅ XSS injection can't steal auth token
- ✅ Safe to store any public user info in state

---

## Testing

### Manual Test Cases

#### Test 1: Initial Load (Not Authenticated)
**Steps:**
1. Clear browser cookies
2. Open http://localhost:3000
3. Wait for page load

**Expected Result:**
- Navbar shows "Sign In" button
- Navbar shows "Get Started" button
- No "Sign out" button
- No user name/email display

#### Test 2: Login Flow
**Steps:**
1. Click "Sign In" button
2. Enter test@example.com / password123
3. Click "Sign In"
4. Wait for redirect

**Expected Result:**
- Toast shows "Welcome back! 👋"
- Redirect to /dashboard
- Navbar shows "Dashboard" link
- Navbar shows "Books" link
- Navbar shows "Sign out" button
- Navbar shows user name + email

#### Test 3: Logout Flow
**Steps:**
1. On authenticated page
2. Click "Sign out" button
3. Wait for processing

**Expected Result:**
- Button shows spinner during logout
- Toast shows "Logged out successfully"
- Redirect to home page
- Navbar shows "Sign In" button
- Navbar shows "Get Started" button

#### Test 4: Page Refresh (Authenticated)
**Steps:**
1. Log in (authenticated state)
2. Press F5 or Ctrl+R (refresh)
3. Wait for auth check

**Expected Result:**
- Brief loading state (skeleton loaders)
- Auth state restored from cookie
- User still logged in
- Navbar shows logout button
- No re-login needed

#### Test 5: Protected Route Without Auth
**Steps:**
1. Clear cookies
2. Navigate directly to http://localhost:3000/dashboard
3. Wait

**Expected Result:**
- Middleware detects no auth
- Redirect to /login
- Can see login form

#### Test 6: Mobile Navigation (Authenticated)
**Steps:**
1. Log in
2. Open on mobile (or resize to <768px)
3. Click hamburger menu
4. Click "Dashboard"
5. Wait

**Expected Result:**
- Menu opens showing links
- Dashboard link clicks
- Menu closes
- Navigate to /dashboard

#### Test 7: Auth Page Behavior
**Steps:**
1. Not logged in
2. Navigate to /login
3. In navbar, click "Create Account"
4. Verify toggle

**Expected Result:**
- On /login: Shows "Create Account" button
- Click button → Navigate to /register
- On /register: Shows "Sign In" button
- Click button → Navigate to /login

#### Test 8: Multiple Logout Attempts
**Steps:**
1. Log in
2. Click logout button 5 times quickly
3. Wait

**Expected Result:**
- First click: Disables button, shows spinner
- Remaining clicks: No effect (button disabled)
- Single logout API call (no duplicates)
- Single redirect to home

---

## Files Modified

### `frontend/components/layout/Navbar.js`
**Changes:**
- Added `useRouter` import
- Added `toast` import
- Added `isLoggingOut` state
- Enhanced `handleLogout()` function with:
  - Error handling (try-catch)
  - Loading state management
  - Toast notifications
  - Redirect after logout
- Improved user info display in authenticated state
- Better loading state styling
- Improved mobile menu handling
- Added accessibility improvements (aria-label, disabled states)

**Lines Changed:** ~30 (additions/enhancements)
**Lines Removed:** ~10 (simplified logic)
**Net Change:** +20 lines

---

## No Backend Changes Required ✅

This implementation uses only existing backend endpoints:
- ✅ `/api/auth/login` - Already exists
- ✅ `/api/auth/logout` - Already exists
- ✅ `/api/auth/profile` - Already exists
- ✅ `/api/auth/register` - Already exists

No changes needed to:
- ✅ API request/response formats
- ✅ HTTP status codes
- ✅ Error messages
- ✅ Cookie configuration
- ✅ Database schema

---

## Production Checklist

- [x] Authentication state persists across page refresh
- [x] Sessions expire safely (cookie expiration)
- [x] Error handling for API failures
- [x] Prevents double-logout with disabled state
- [x] User feedback via toast notifications
- [x] Mobile and desktop optimized
- [x] Accessibility (ARIA labels, semantic HTML)
- [x] Simple, maintainable code
- [x] No external dependencies beyond existing
- [x] Works with User and Admin roles
- [x] Logout properly clears session
- [x] Redirect after logout to home
- [x] Loading states prevent UI flicker
- [x] Error recovery with retry capability

---

## Maintenance Notes

### Future Enhancements (Not Required)
- Add "Remember Me" functionality (extends cookie expiration)
- Add role-based navbar variations (if needed)
- Add user profile dropdown menu
- Add notification bell for alerts
- Add dark mode toggle
- Add language selector

### Common Issues & Solutions

**Issue:** Navbar still shows "Sign In" after login
- **Cause:** AuthContext not updated
- **Solution:** Check `/api/auth/profile` returns correct data

**Issue:** Logout doesn't redirect
- **Cause:** Router not imported correctly
- **Solution:** Verify `useRouter` from `next/navigation`

**Issue:** Cookies not sent with requests
- **Cause:** `withCredentials: true` missing
- **Solution:** Check Axios config in `api.js`

**Issue:** Protected route redirects to login even when authenticated
- **Cause:** Middleware auth check fails
- **Solution:** Verify `/api/auth/profile` endpoint works

---

## Conclusion

This implementation provides a production-ready, secure authentication-aware navbar that:
1. ✅ Shows appropriate UI based on authentication state
2. ✅ Handles all authentication flows correctly
3. ✅ Provides proper error handling and user feedback
4. ✅ Maintains sessions across page refreshes
5. ✅ Protects routes with middleware validation
6. ✅ Uses industry-standard HTTP-only cookies
7. ✅ Maintains project structure and conventions
8. ✅ Remains simple and maintainable
9. ✅ Requires no backend changes
10. ✅ Works with existing API contracts
