import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
  try {
    console.log('=== WEBHOOK DEBUG START ===');
    console.log('Webhook headers:', {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // 1. Ensure req.body is the raw unparsed string/buffer
    const payloadString = req.body.toString('utf8');
    console.log('Webhook payload:', payloadString);

    // 2. Verify using the raw string
    await whook.verify(payloadString, headers);

    // 3. Parse it into an object ONLY after successful verification
    const parsedBody = JSON.parse(payloadString);
    const { data, type } = parsedBody;
    console.log('Webhook type:', type);
    console.log('Webhook data:', data);

    switch (type) {
      case "user.created": {
        console.log('Creating new user in MongoDB...');
        const userData = {
            _id: data.id,
            email: data.email_addresses[0].email_address,
            // Fallback to empty string if first/last name are null
            username: `${data.first_name || ""} ${data.last_name || ""}`.trim(), 
            image: data.image_url || 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y',
            role: data.public_metadata?.role || "user",
        }
        console.log('User data to create:', userData);
        const newUser = await User.create(userData);
        console.log('User created successfully:', newUser);
        break;
      }
      case "user.updated": {
        console.log('Updating user in MongoDB...');
         const userData = {
            email: data.email_addresses[0].email_address,
            username: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
            image: data.image_url,
            role: data.public_metadata?.role || "user",
        }
        console.log('User data to update:', userData);
        const updatedUser = await User.findByIdAndUpdate(data.id, userData);
        console.log('User updated successfully:', updatedUser);
        break;
      }
      case "user.deleted": {
        console.log('Deleting user from MongoDB:', data.id);
        const deletedUser = await User.findByIdAndDelete(data.id);
        console.log('User deleted successfully:', deletedUser);
        break;
      }
      default:
        console.log('Unknown webhook type:', type);
        break;
    }

    console.log('=== WEBHOOK DEBUG END ===');
    res.json({ success: true, message: "Webhook Received" });
  } catch (error) {
    console.log("Webhook Error:", error.message);
    res.status(400).json({ success: false, message: error.message });
  }
};

export default clerkWebhooks;