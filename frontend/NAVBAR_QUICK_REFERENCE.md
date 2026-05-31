# Authentication-Aware Navbar - Quick Reference Guide

## 🎯 What Was Implemented

A production-ready authentication-aware navbar that automatically displays different UI based on user authentication state.

---

## 📋 Quick Feature List

| State | Displayed | Hidden |
|-------|-----------|--------|
| **Not Authenticated** | Sign In, Get Started buttons | Logout, Dashboard, Books |
| **Authenticated** | Home, Dashboard, Books, User info, Sign out | Sign In, Get Started |
| **Loading** | Skeleton loaders | Everything |
| **Auth Page** | Sign In/Register toggle | All other nav |

---

## 🔐 How It Works

```
1. User visits app
2. AuthContext checks /api/auth/profile with HTTP-only cookie
3. If valid → Navbar shows "Sign out" + navigation
4. If invalid → Navbar shows "Sign in" + "Get started"
5. User logs in/out → AuthContext updates → Navbar re-renders instantly
```

---

## 📂 Files Changed

**Only 1 file modified:**
- `frontend/components/layout/Navbar.js`

**No backend changes required** ✅

---

## 🚀 Key Features

### ✅ Unauthenticated State
```javascript
// Navbar shows:
<Button>Sign In</Button>        // → /login
<Button>Get Started</Button>     // → /register
```

### ✅ Authenticated State
```javascript
// Navbar shows:
<Link>Home</Link>
<Link>Dashboard</Link>
<Link>Books</Link>
<span>{user.name}</span>
<span>{user.email}</span>
<Button onClick={handleLogout}>Sign out</Button>
```

### ✅ Logout Behavior
```javascript
const handleLogout = async () => {
  setIsLoggingOut(true);           // Show spinner
  await logout();                  // Call API
  router.push("/");                // Redirect to home
  toast.success("Logged out!");    // Show notification
};
```

### ✅ Mobile Menu
- Opens when authenticated
- Closes when you click a link
- Shows same options as desktop
- Hidden when not authenticated

### ✅ Loading State
- Shows skeleton placeholders on initial load
- Prevents UI flicker
- Buttons disabled until auth check completes

---

## 🔄 State Transitions

```
Page Load → AuthContext checks auth (calls /api/auth/profile)
           ↓
      ┌────┴────┐
      ↓         ↓
   Valid      Invalid
   Cookie     Cookie
      ↓         ↓
  Auth ✓      Auth ✗
      ↓         ↓
  [Show Logout] [Show Sign In]
```

---

## 🛠️ How Authentication Works

### Cookie-Based (No localStorage)
```javascript
// API is configured to auto-send cookies
const API = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true  // ← This sends cookies automatically
});

// Login:
POST /api/auth/login → Backend sets HTTP-only cookie

// Check auth:
GET /api/auth/profile → Backend validates cookie

// Logout:
POST /api/auth/logout → Backend deletes cookie
```

### AuthContext Manages State
```javascript
const { 
  user,            // { name, email, ... }
  loading,         // true during auth check
  isAuthenticated, // true if valid cookie
  logout,          // function to logout
  login            // function to login
} = useAuth();
```

---

## 🧪 Testing

### Test 1: Not Authenticated
```
1. Clear cookies
2. Visit http://localhost:3000
3. Navbar shows "Sign In" + "Get Started" ✓
```

### Test 2: Login
```
1. Click "Sign In"
2. Enter email/password
3. Submit
4. Navbar shows "Sign out" + user name ✓
```

### Test 3: Logout
```
1. Click "Sign out"
2. Button shows spinner ✓
3. Toast says "Logged out successfully" ✓
4. Redirect to home ✓
5. Navbar shows "Sign In" again ✓
```

### Test 4: Page Refresh
```
1. Log in
2. Press F5
3. Auth state persists (no re-login needed) ✓
```

### Test 5: Protected Routes
```
1. Clear cookies
2. Try to access /dashboard
3. Middleware redirects to /login ✓
```

---

## 📦 No Backend Changes

All endpoints already exist:
- ✅ `POST /api/auth/login`
- ✅ `POST /api/auth/logout`
- ✅ `GET /api/auth/profile`
- ✅ `POST /api/auth/register`

No API contracts changed, no response formats changed.

---

## 🎨 UI Behavior

### Desktop
```
┌──────────────────────────────────────┐
│ 🏠 BookHub  Home Dashboard Books  👤 Sign out │
└──────────────────────────────────────┘
```

### Mobile (Authenticated)
```
┌───────────────────────┐
│ 🏠 BookHub         ☰ │
└───────────────────────┘
  ↓ (click menu)
┌───────────────────────┐
│ Home                  │
│ Dashboard             │
│ Books                 │
│ Signed in as...       │
│ 🔴 Sign out           │
└───────────────────────┘
```

### Mobile (Not Authenticated)
```
┌───────────────────────┐
│ 🏠 BookHub  [Sign In] │
└───────────────────────┘
(No hamburger menu)
```

---

## 🔐 Security Highlights

- ✅ Token stored in HTTP-only cookie (not accessible via JavaScript)
- ✅ XSS attack can't steal the token
- ✅ CORS configured for `localhost:3000`
- ✅ Session expires after 24 hours
- ✅ Middleware validates auth on protected routes
- ✅ No tokens in localStorage (safe!)

---

## 🚨 Error Handling

### Login Fails
- Shows inline validation errors
- Toast notification with error message
- User stays on login page

### Logout Fails
- Button re-enables for retry
- Toast shows "Failed to logout"
- Local state still clears for UX

### Session Expires
- Next API call returns 401
- AuthContext detects and clears state
- Navbar shows "Sign In" automatically
- User redirected to login by middleware

---

## 🔧 Common Tasks

### How to Check If User Is Authenticated
```javascript
import { useAuth } from "@/context/AuthContext";

export default function MyComponent() {
  const { isAuthenticated, user } = useAuth();
  
  if (isAuthenticated) {
    return <div>Welcome, {user.name}!</div>;
  }
  
  return <div>Please sign in</div>;
}
```

### How to Logout Programmatically
```javascript
const { logout } = useAuth();

const handleLogout = async () => {
  await logout();
  // Do something after logout
};
```

### How to Protect a Route
```javascript
// Middleware already protects these:
// - /dashboard
// - /books
// - /books/add
// - /books/edit/*

// Add more in middleware.js:
const protectedRoutes = [
  "/dashboard",
  "/books",
  "/books/add",
  "/books/edit",
  "/settings"  // ← Add here
];
```

---

## 📚 File Reference

### `Navbar.js` - Main Implementation
- Line 1-7: Imports
- Line 9-14: State setup
- Line 16-24: useAuth() hook
- Line 26-38: handleLogout() function
- Line 40-42: handleMobileNavClick() function
- Line 44-48: Logo section
- Line 50-77: Desktop authenticated navigation
- Line 79-97: Desktop unauthenticated navigation
- Line 99-132: Mobile navigation

### `AuthContext.js` - State Management
- Manages: user, isAuthenticated, loading
- Methods: login(), logout(), register()
- Auto-validates on app mount

### `middleware.js` - Route Protection
- Validates `/api/auth/profile` on protected routes
- Redirects to `/login` if not authenticated

### `api.js` - HTTP Client
- Configured with `withCredentials: true`
- Automatically sends/receives cookies

---

## 🎓 For Junior Developers

### Understanding the Flow

1. **App starts** → AuthContext runs useEffect
2. **useEffect calls** `/api/auth/profile`
3. **Backend checks** the HTTP-only cookie
4. **If cookie valid** → Returns user data
5. **If cookie invalid** → Returns 401 error
6. **AuthContext sets** `isAuthenticated` state
7. **Navbar sees** state change and re-renders
8. **Navbar shows** appropriate buttons

### Why HTTP-Only Cookies?

- Safer than localStorage (can't be stolen by JavaScript)
- Browser automatically sends with every request
- Backend automatically sets on login
- Backend automatically deletes on logout

### Why No JWT in localStorage?

Because:
- JavaScript XSS attack could steal it
- HTTP-only cookie can't be stolen this way
- Still secure because we validate on the backend

---

## ✅ Requirements Fulfilled

| Requirement | Status | How |
|-------------|--------|-----|
| Show Sign In when not auth | ✅ | Line 94-97 in Navbar |
| Show Get Started when not auth | ✅ | Line 94-97 in Navbar |
| Hide Sign In when auth | ✅ | Conditional rendering |
| Hide Get Started when auth | ✅ | Conditional rendering |
| Show Logout when auth | ✅ | Line 77 in Navbar |
| Works for User role | ✅ | AuthContext handles all |
| Works for Admin role | ✅ | AuthContext handles all |
| Use existing APIs | ✅ | No new endpoints |
| Logout calls API | ✅ | Line 31: API.post() |
| Clear session | ✅ | AuthContext clears state |
| Update UI immediately | ✅ | State triggers re-render |
| Redirect after logout | ✅ | Line 34: router.push() |
| Proper error handling | ✅ | Try-catch + toast |
| Update on login | ✅ | AuthContext detects |
| Update on logout | ✅ | handleLogout() |
| Update on refresh | ✅ | useEffect on mount |
| Update on reload | ✅ | AuthContext checks |
| Preserve structure | ✅ | No files moved |
| Simple code | ✅ | Straightforward logic |
| Beginner-friendly | ✅ | Clear variable names |

---

## 🚀 Next Steps

1. **Test the navbar** on login/logout
2. **Verify redirects** work correctly
3. **Check mobile** responsiveness
4. **Test error cases** (invalid credentials, etc)
5. **Verify protected routes** redirect properly
6. **Test page refresh** preserves auth state

---

## 📞 Support

If something's not working:

1. **Check browser console** for errors
2. **Verify backend is running** (http://localhost:8000)
3. **Check cookies** in browser DevTools
4. **Verify AuthContext** is in layout.js
5. **Ensure Navbar** is imported in layout.js
6. **Check Axios config** has withCredentials: true

---

## 🎉 Summary

You now have a production-ready authentication-aware navbar that:
- Shows appropriate UI based on auth state
- Handles all auth flows seamlessly
- Provides proper error handling
- Works on mobile and desktop
- Maintains sessions across refreshes
- Requires no backend changes
- Uses industry-standard HTTP-only cookies
- Remains simple and maintainable

Enjoy! 🚀
