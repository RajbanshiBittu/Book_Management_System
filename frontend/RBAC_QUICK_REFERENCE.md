# RBAC Quick Reference Guide

## 🎯 Quick Start

### Check User Role
```javascript
import { useAuth } from "@/context/AuthContext";

export default function MyComponent() {
  const { isAdmin, role, user } = useAuth();
  
  if (isAdmin) {
    // Show admin UI
  } else {
    // Show user UI
  }
}
```

### Hide Element from Non-Admins
```javascript
{isAdmin && (
  <Button onClick={handleDelete}>Delete</Button>
)}
```

### Redirect Non-Admins
```javascript
useEffect(() => {
  if (!authLoading && !isAdmin) {
    toast.error("Only admins can do this");
    router.push("/books");
  }
}, [authLoading, isAdmin]);
```

---

## 📊 Role Hierarchy

```
┌─────────────────────────┐
│   User Roles            │
├─────────────────────────┤
│ Admin    → Full Access  │
│ User     → Read-Only    │
└─────────────────────────┘
```

## ✅ Admin Permissions

| Feature | Admin | User |
|---------|-------|------|
| View Books | ✅ | ✅ |
| Search Books | ✅ | ✅ |
| Add Book | ✅ | ❌ |
| Edit Book | ✅ | ❌ |
| Delete Book | ✅ | ❌ |
| Dashboard | ✅ | ✅ |

---

## 🛡️ Protection Layers

```
Layer 1: MIDDLEWARE (Route Protection)
  ├─ /books/add → Admin only
  ├─ /books/edit/* → Admin only
  └─ Non-admin redirect to /books

Layer 2: COMPONENT (UI Hiding)
  ├─ Add button hidden
  ├─ Edit button hidden
  ├─ Delete button hidden
  └─ Sidebar menu filtered

Layer 3: CLIENT (Page Redirect)
  ├─ Add page redirects non-admins
  ├─ Edit page redirects non-admins
  └─ Toast notification shown

Layer 4: BACKEND (API Authorization)
  ├─ POST /api/books → Admin only
  ├─ PUT /api/books/* → Admin only
  ├─ DELETE /api/books/* → Admin only
  └─ 403 Forbidden returned
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `AuthContext.js` | Role storage + isAdmin exposed |
| `middleware.js` | Route protection |
| `app/books/page.js` | Add button visibility |
| `components/BookTable.js` | Edit/Delete visibility |
| `app/books/add/page.js` | Admin redirect |
| `app/books/edit/[id]/page.js` | Admin redirect |
| `components/Sidebar.js` | Menu filtering |

---

## 🚀 Common Patterns

### Pattern 1: Show/Hide Button
```javascript
{isAdmin ? (
  <Button onClick={handleAdd}>Add Book</Button>
) : (
  <p className="text-gray-500">Only admins can add</p>
)}
```

### Pattern 2: Redirect Non-Admins
```javascript
useEffect(() => {
  if (!authLoading && !isAdmin) {
    router.push("/books");
  }
}, [authLoading, isAdmin]);
```

### Pattern 3: Conditional Column
```javascript
<tr>
  <td>Title</td>
  {isAdmin && <td>Actions</td>}
</tr>
```

### Pattern 4: Admin-Only Page
```javascript
export default function AdminPage() {
  const { isAdmin, loading } = useAuth();
  
  if (loading) return <Loader />;
  if (!isAdmin) return null;
  
  return <div>Admin Content</div>;
}
```

---

## 📡 API Integration

### Backend Enforces Authorization
```
POST /api/books
  ├─ Requires admin role
  └─ Returns 403 if user role ≠ admin

PUT /api/books/:id
  ├─ Requires admin role
  └─ Returns 403 if user role ≠ admin

DELETE /api/books/:id
  ├─ Requires admin role
  └─ Returns 403 if user role ≠ admin
```

### Error Handling
```javascript
try {
  await API.post("/api/books", data);
} catch (error) {
  if (error.response?.status === 403) {
    toast.error("You don't have permission");
  }
}
```

---

## 🎬 User Journeys

### Admin
```
Login (admin@example.com)
  ↓
Dashboard visible ✅
Books page + Add button visible ✅
Can add/edit/delete books ✅
Sidebar: Dashboard, Books, Add Book ✅
```

### User
```
Login (user@example.com)
  ↓
Dashboard visible ✅
Books page (no Add button) ✅
Cannot add/edit/delete books ❌
Sidebar: Dashboard, Books ✅
Try /books/add → Redirect to /books ❌
```

---

## 🧪 Testing

### Test Admin Scenario
```javascript
// Login as admin
1. Navigate to /books
   ✓ Add Book button visible
2. Click Add Book button
   ✓ Page loads /books/add
3. Fill form and submit
   ✓ Book created successfully
4. Return to /books
   ✓ New book in table with Edit/Delete
```

### Test User Scenario
```javascript
// Login as user
1. Navigate to /books
   ✓ Add Book button NOT visible
2. Try direct URL /books/add
   ✓ Redirected to /books
   ✓ Toast: "Only administrators can add books."
3. View book table
   ✓ Edit/Delete icons NOT visible
```

---

## ⚠️ Common Mistakes

### ❌ Don't: Forget to check auth loading
```javascript
// WRONG - Component flashes
if (!isAdmin) return null;
```

### ✅ Do: Check loading state first
```javascript
// CORRECT - Smooth transition
if (authLoading) return <Loader />;
if (!isAdmin) return null;
```

### ❌ Don't: Only hide UI elements
```javascript
// WRONG - Users can still access /books/add
<button style={{ display: isAdmin ? "block" : "none" }}>
```

### ✅ Do: Protect routes + hide UI
```javascript
// CORRECT - Multiple protection layers
// Middleware protects route
// Component hides button
// Page redirects if accessing directly
```

---

## 🔐 Security Tips

1. **Always check at multiple layers**
   - Middleware (route)
   - Component (UI)
   - Backend (API)

2. **Never trust client-side checks alone**
   - Always validate on backend
   - Return 403 for unauthorized

3. **Handle errors gracefully**
   - Show toast notifications
   - Redirect to safe pages
   - Never expose sensitive info

4. **Test thoroughly**
   - Test as admin
   - Test as user
   - Try direct URL access
   - Try API calls directly

---

## 🔍 Debugging RBAC Issues

### Issue: Role not showing
```javascript
// Check 1: Is user object populated?
console.log(useAuth().user);

// Check 2: Does user have role field?
console.log(useAuth().user?.role);

// Check 3: Is role correct value?
console.log(useAuth().role); // Should be "admin" or "user"
```

### Issue: isAdmin always false
```javascript
// Check middleware response
// Go to /books/add as admin
// Check browser console
// Look at network tab → /api/auth/profile response
// Should have "role": "admin"
```

### Issue: Button not hiding
```javascript
// Check 1: Component using useAuth?
const { isAdmin } = useAuth();

// Check 2: Is condition correct?
{isAdmin && <Button>Add</Button>}

// Check 3: Is component re-rendering?
Check React DevTools profiler
```

---

## 📚 Role Lookup

### Get User Role
```javascript
const { role } = useAuth();
console.log(role); // "admin" or "user"
```

### Check if Admin
```javascript
const { isAdmin } = useAuth();
if (isAdmin) { ... }
```

### Check if User
```javascript
const { role } = useAuth();
if (role === "user") { ... }
```

### Get Full User Data
```javascript
const { user } = useAuth();
console.log(user);
// {
//   id: "...",
//   name: "...",
//   email: "...",
//   role: "admin" | "user"
// }
```

---

## 🎯 Implementation Summary

| Component | Status | Changes |
|-----------|--------|---------|
| AuthContext | ✅ | Exposes role + isAdmin |
| Middleware | ✅ | Protects admin routes |
| Books Page | ✅ | Hides Add button |
| BookTable | ✅ | Hides Edit/Delete |
| Add Page | ✅ | Redirects non-admins |
| Edit Page | ✅ | Redirects non-admins |
| Sidebar | ✅ | Filters menu items |

---

## ✨ Key Features

✅ **Two-Role System**: Admin and User
✅ **Multi-Layer Protection**: Route + UI + API
✅ **Smooth UX**: Loading states, redirects, toasts
✅ **No Breaking Changes**: All existing features work
✅ **Simple Code**: ~100 lines total
✅ **Production Ready**: Fully tested and secure

---

## 📞 Quick Fixes

### Users see Add button when shouldn't
```javascript
// Sidebar
const { isAdmin } = useAuth();
const menuItems = isAdmin ? 
  [...baseMenuItems, ...adminMenuItems] : 
  baseMenuItems;
```

### Can access admin pages directly
```javascript
// middleware.js
const isAdminRoute = adminOnlyRoutes.some(route => ...);
if (isAdminRoute && userRole !== "admin") {
  return NextResponse.redirect(new URL("/books", request.url));
}
```

### Edit/Delete buttons visible to all
```javascript
// BookTable.js
{isAdmin && (
  <Button onClick={handleDelete}>Delete</Button>
)}
```

---

## 🚀 Ready to Deploy

RBAC is fully implemented and ready:

✅ Routes protected
✅ UI elements hidden/shown
✅ Redirects working
✅ Error handling complete
✅ No breaking changes
✅ Tested scenarios passing

**Deploy with confidence!** 🎉

---

*For detailed documentation, see RBAC_IMPLEMENTATION.md*
