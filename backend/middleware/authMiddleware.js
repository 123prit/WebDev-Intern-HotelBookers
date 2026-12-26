import User from "../models/User.js";
import { getAuth } from "@clerk/express";
import { clerkClient } from "@clerk/clerk-sdk-node";

// Middleware to check if user is authenticated
export const protect = async (req, res, next) => {
    try {
        console.log('=== AUTH DEBUG START ===');
        console.log('Request URL:', req.url);
        console.log('Request Method:', req.method);
        console.log('Auth Headers:', req.headers.authorization);
        
        // Try to get userId from session cookie first
        let userId;
        try {
            const auth = getAuth(req);
            userId = auth.userId;
            console.log('Clerk User ID from session:', userId);
        } catch (error) {
            console.log('Session auth failed, trying JWT...');
        }
        
        // If no session, try JWT from Authorization header
        if (!userId && req.headers.authorization) {
            try {
                const token = req.headers.authorization.replace('Bearer ', '');
                console.log('JWT Token found, length:', token.length);
                
                // Initialize Clerk client and verify JWT
                const clerk = clerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
                const payload = await clerk.verifyToken(token);
                userId = payload.sub;
                console.log('Clerk User ID from JWT:', userId);
            } catch (jwtError) {
                console.log('JWT verification failed:', jwtError.message);
            }
        }
        
        if (!userId) {
            console.log('ERROR: No userId from Clerk (session or JWT)');
            return res.status(401).json({ success: false, message: "Not authenticated with Clerk" });
        }

        console.log('Looking for user in MongoDB with ID:', userId);
        const user = await User.findById(userId);
        console.log('MongoDB User Found:', user ? 'YES' : 'NO');
        
        if (!user) {
            console.log('ERROR: User not found in MongoDB');
            console.log('Available users in MongoDB:');
            const allUsers = await User.find({});
            console.log('User IDs:', allUsers.map(u => u._id));
            return res.status(404).json({ success: false, message: "User not found in database. Please sync Clerk user." });
        }

        console.log('User Role:', user.role);
        console.log('=== AUTH DEBUG END ===');
        req.user = user;
        next();
    } catch (error) {
        console.log('AUTH MIDDLEWARE ERROR:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// NEW Middleware to check if the authenticated user is an admin
export const isAdmin = async (req, res, next) => {
    // protect() has already run, so req.user should exist.
    // We just check if their role is exactly "admin"
    if (req.user && req.user.role === "admin") {
        next(); // They are an admin! Let them pass to the controller.
    } else {
        // If not, block the request
        res.status(403).json({ 
            success: false, 
            message: "Access denied: Not authorized as an admin" 
        });
    }
};