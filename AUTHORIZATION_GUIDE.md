# Authorization Flow in Hotel Booking Project

## Overview
This project uses **Clerk** for authentication with a hybrid approach supporting both **session cookies** and **JWT tokens**.

---

## 🔄 Complete Authorization Flow

### 1. **Frontend Authentication (Clerk)**
```javascript
// Clerk Provider Setup (main.jsx)
<ClerkProvider publishableKey={VITE_CLERK_PUBLISHABLE_KEY}>
  <App />
</ClerkProvider>

// User Authentication
const { user, getToken } = useAuth();
const token = await getToken(); // Returns JWT token
```

### 2. **Backend Authentication (Clerk Middleware)**
```javascript
// server.js
app.use(clerkMiddleware()); // Handles session cookies

// Custom auth middleware (authMiddleware.js)
export const protect = async (req, res, next) => {
  // Try session cookie first
  let userId = getAuth(req).userId;
  
  // Fallback to JWT token
  if (!userId && req.headers.authorization) {
    const token = req.headers.authorization.replace('Bearer ', '');
    const payload = await clerk.verifyToken(token);
    userId = payload.sub;
  }
  
  // Check user in MongoDB
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  
  req.user = user;
  next();
};
```

---

## 🏗️ Architecture Layers

### **Layer 1: Clerk Authentication**
- **Frontend**: `@clerk/clerk-react` 
- **Backend**: `@clerk/express` + `@clerk/clerk-sdk-node`
- **Methods**: Session cookies + JWT tokens

### **Layer 2: MongoDB User Sync**
```javascript
// User creation flow
Clerk User Created → Webhook → MongoDB User Document
```

### **Layer 3: Role-Based Access Control**
```javascript
// User roles in MongoDB
{
  _id: "user_3AvH7ryccO4LwqFJvvCXowGXyqu",
  role: "user" | "hotelOwner" | "admin"
}

// Middleware checks
export const isAdmin = (req, res, next) => {
  if (req.user.role === "admin") next();
  else res.status(403).json({ message: "Access denied" });
};
```

---

## 📡 API Endpoints Protection

### **Protected Routes**
```javascript
// User routes
app.use("/api/user", userRouter);           // Requires auth

// Booking routes  
bookingRouter.post('/book', protect, createBooking);
bookingRouter.get('/user', protect, getUserBookings);

// Admin routes
adminRouter.get('/dashboard', protect, isAdmin, getDashboard);
```

### **Public Routes**
```javascript
// Room viewing
app.use("/api/rooms", roomRouter);         // No auth required

// Availability check
bookingRouter.post('/check-availability', checkAvailabilityAPI);
```

---

## 🔐 Token Flow Diagram

```
Frontend (Browser)           Backend (Server)
     ↓                            ↓
1. User signs in with Clerk
     ↓                            ↓
2. Gets JWT token via getToken()
     ↓                            ↓
3. API request with Bearer token
     ↓                            ↓
4. Backend receives: Authorization: Bearer <JWT>
     ↓                            ↓
5. Auth middleware:
   - Try session cookie first
   - Fallback to JWT verification
   - Extract userId from token
     ↓                            ↓
6. Check MongoDB for user
     ↓                            ↓
7. If found: req.user = userData
     ↓                            ↓
8. Proceed to controller
```

---

## 🛡️ Security Features

### **1. Dual Authentication Support**
```javascript
// Supports both methods:
getAuth(req).userId           // Session cookie
clerk.verifyToken(token)     // JWT Bearer token
```

### **2. User Synchronization**
```javascript
// Webhook ensures MongoDB sync
app.post('/api/webhooks/clerk', clerkWebhooks);

// Manual sync fallback
await axios.post('/api/user/sync', userData);
```

### **3. Role-Based Protection**
```javascript
// Different access levels:
user      → Can book rooms
hotelOwner → Can manage hotels  
admin     → Can manage everything
```

---

## 🚀 Frontend Usage

### **Making Authenticated Requests**
```javascript
// AppContext.jsx
const { data } = await axios.get('/api/user', { 
  headers: { Authorization: `Bearer ${await getToken()}` } 
});

// Booking request
const { data } = await axios.post('/api/bookings/book', bookingData, {
  headers: { Authorization: `Bearer ${await getToken()}` }
});
```

### **Checking User Role**
```javascript
// After authentication
const { isOwner, isAdmin } = useAppContext();

if (isAdmin) {
  // Show admin features
}
```

---

## 🔧 Debugging Authorization

### **Frontend Debug Component**
```javascript
// AuthDebug.jsx shows:
- Clerk user status
- Token availability  
- API connectivity
- User role detection
```

### **Backend Debug Logs**
```javascript
// Auth middleware logs:
=== AUTH DEBUG START ===
Request URL: /api/bookings/book
Auth Headers: Bearer eyJhbGciOi...
Clerk User ID from JWT: user_3AvH7ryccO4LwqFJvvCXowGXyqu
MongoDB User Found: YES
User Role: user
=== AUTH DEBUG END ===
```

---

## ⚠️ Common Issues & Solutions

### **Issue 1: 401 Not Authenticated**
**Cause**: JWT token not verified
**Solution**: Updated middleware to support both sessions and JWT

### **Issue 2: 404 User Not Found**  
**Cause**: User exists in Clerk but not MongoDB
**Solution**: Manual sync endpoint `/api/user/sync`

### **Issue 3: 403 Access Denied**
**Cause**: User role insufficient
**Solution**: Check user role in MongoDB

---

## 🎯 Best Practices

1. **Always verify tokens** - Never trust client-side claims
2. **Sync users immediately** - Use webhooks + manual sync
3. **Role-based access** - Implement proper RBAC
4. **Debug logging** - Track auth flow issues
5. **Fallback methods** - Support multiple auth methods

---

## 📝 Summary

This authorization system provides:
- ✅ **Secure authentication** via Clerk
- ✅ **Flexible token handling** (sessions + JWT)
- ✅ **Database synchronization** (Clerk ↔ MongoDB)
- ✅ **Role-based access control**
- ✅ **Comprehensive debugging**
- ✅ **Fallback mechanisms**
