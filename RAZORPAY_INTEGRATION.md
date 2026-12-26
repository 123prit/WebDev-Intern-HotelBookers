# Razorpay Integration Guide

This document explains the Razorpay payment integration implemented in the Hotel Bookers project.

## Overview

The project now includes a complete Razorpay payment integration with:
- Backend API endpoints for creating and verifying payments
- Frontend React component for payment processing
- Proper error handling and validation

## Backend Integration

### Files Added/Modified:

1. **`backend/controllers/bookingController.js`** - Razorpay payment controllers
2. **`backend/routes/bookingRoutes.js`** - Payment API routes
3. **`backend/server.js`** - Updated to include booking routes
4. **`backend/package.json`** - Added razorpay dependency
5. **`backend/.env`** - Added Razorpay environment variables

### API Endpoints:

#### Create Order
```
POST /api/booking/create-order
Body: { "amount": 1000 }
Response: { "success": true, "orderId": "order_xxx", "amount": 100000, "currency": "INR" }
```

#### Verify Payment
```
POST /api/booking/verify-payment
Body: { 
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx", 
  "razorpay_signature": "signature_xxx"
}
Response: { "success": true, "message": "Payment verified successfully" }
```

## Frontend Integration

### Files Added:

1. **`client/src/components/RazorpayPayment.jsx`** - Complete payment component
2. **`client/src/App.jsx`** - Added payment route

### Features:

- Dynamic Razorpay script loading
- Order creation and payment processing
- Payment verification
- Error handling and user feedback
- Test card information display

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install razorpay
```

### 2. Environment Configuration

Update `backend/.env` with your Razorpay credentials:

```env
# Razorpay keys (get from https://dashboard.razorpay.com/)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 3. Start Services

```bash
# Backend
cd backend
npm run server

# Frontend (in another terminal)
cd client
npm run dev
```

### 4. Test the Integration

1. Navigate to `http://localhost:5173/payment`
2. Enter an amount (e.g., 1000)
3. Click "Pay Now"
4. Use test credentials:
   - Card: 4111 1111 1111 1111
   - Any future date
   - Random CVV

## Security Notes

- Never commit actual Razorpay keys to version control
- Use environment variables for all sensitive data
- Implement proper authentication middleware in production
- Validate all payment data on the backend
- Use HTTPS in production

## Production Checklist

- [ ] Replace test keys with live Razorpay keys
- [ ] Add authentication middleware to booking routes
- [ ] Implement proper order tracking in database
- [ ] Add webhook handling for payment confirmations
- [ ] Set up proper CORS configuration
- [ ] Add rate limiting to payment endpoints
- [ ] Implement proper error logging
- [ ] Add payment failure handling and retry logic

## Testing

### Test Credentials
- **Card Number**: 4111 1111 1111 1111
- **Expiry**: Any future date
- **CVV**: Any 3 digits
- **OTP**: 111111

### Test Scenarios
1. Successful payment
2. Failed payment (insufficient funds)
3. Payment verification failure
4. Network timeout handling
5. Invalid amount handling

## Troubleshooting

### Common Issues

1. **"Razorpay credentials not configured"**
   - Check environment variables are set correctly
   - Restart the server after updating .env

2. **"Failed to load Razorpay SDK"**
   - Check internet connection
   - Verify Razorpay CDN is accessible

3. **Payment verification fails**
   - Ensure webhook secret is correct
   - Check signature generation logic

4. **CORS errors**
   - Verify frontend URL is in CORS allowed origins
   - Check API endpoint URLs are correct

## API Reference

### Create Order
- **Method**: POST
- **URL**: `/api/booking/create-order`
- **Headers**: `Content-Type: application/json`
- **Body**: 
  ```json
  { "amount": 1000 }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "orderId": "order_xxx",
    "amount": 100000,
    "currency": "INR"
  }
  ```

### Verify Payment
- **Method**: POST
- **URL**: `/api/booking/verify-payment`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "razorpay_order_id": "order_xxx",
    "razorpay_payment_id": "pay_xxx",
    "razorpay_signature": "signature_xxx"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Payment verified successfully"
  }
  ```

## Support

For Razorpay-specific issues, refer to:
- [Razorpay Documentation](https://razorpay.com/docs/)
- [Razorpay Support](https://razorpay.com/support/)

For project-specific issues, check the server logs and ensure all dependencies are properly installed.
