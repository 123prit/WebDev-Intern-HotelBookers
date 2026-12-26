import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getUserData,
  storeRecentSearchedCities,
} from "../controllers/userController.js";
import User from "../models/User.js";

const userRouter = express.Router();

// Role management endpoint (admin only)
userRouter.put("/role", protect, async (req, res) => {
  try {
    const { userId, newRole } = req.body;
    
    // Only admins can change roles
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Only admins can change roles" });
    }
    
    if (!userId || !newRole) {
      return res.status(400).json({ success: false, message: "Missing userId or newRole" });
    }
    
    const validRoles = ["user", "hotelOwner", "admin"];
    if (!validRoles.includes(newRole)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    
    const oldRole = user.role;
    user.role = newRole;
    await user.save();
    
    console.log(`🎭 Role changed: ${user.email} from ${oldRole} to ${newRole}`);
    
    res.json({ 
      success: true, 
      message: `Role updated from ${oldRole} to ${newRole}`,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Role update error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all users (admin only)
userRouter.get("/all", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Only admins can view all users" });
    }
    
    const users = await User.find({}).select("_id email role createdAt");
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Manual sync endpoint - create user if not exists
userRouter.post("/sync", async (req, res) => {
  try {
    const { clerkUserId, email, username, image } = req.body;
    
    if (!clerkUserId || !email) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    let user = await User.findById(clerkUserId);
    
    if (!user) {
      user = new User({
        _id: clerkUserId,
        email,
        username: username || email.split('@')[0],
        image: image || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y',
        role: "user"
      });
      await user.save();
      console.log('✅ User created manually:', user);
    }

    res.json({ success: true, message: "User synced successfully", user });
  } catch (error) {
    console.error('❌ Sync error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Test endpoint - no authentication required
userRouter.get("/test", async (req, res) => {
  try {
    const users = await User.find({});
    res.json({ 
      success: true, 
      message: "Test endpoint working",
      userCount: users.length,
      users: users.map(u => ({ _id: u._id, email: u.email, role: u.role }))
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

// TEMPORARY: Remove protection for testing
userRouter.get("/", protect,  getUserData);
userRouter.post("/store-recent-search", protect, storeRecentSearchedCities);

export default userRouter;
