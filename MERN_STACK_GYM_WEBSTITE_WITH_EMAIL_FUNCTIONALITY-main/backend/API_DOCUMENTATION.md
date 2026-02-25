# Gym Website API Documentation

## Base URL
```
http://localhost:4000/api
```

## Available Endpoints

### 1. Health Check
**GET** `/health`
- Description: Check if the backend is running
- Response: 
```json
{
  "success": true,
  "message": "Backend is running",
  "timestamp": "2026-02-25T05:19:25.415Z"
}
```

### 2. Contact Form
**POST** `/send/mail`
- Description: Send contact form email to gym admin
- Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'm interested in personal training"
}
```
- Response:
```json
{
  "success": true,
  "message": "Message Sent Successfully. We'll get back to you soon!"
}
```

### 3. Get Pricing Plans
**GET** `/pricing`
- Description: Get all gym membership pricing plans
- Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Basic Membership",
      "price": "$29/month",
      "features": ["Access to gym equipment", "Basic workout plans", "Locker room access"]
    },
    {
      "id": 2,
      "name": "Pro Membership",
      "price": "$49/month",
      "features": ["All Basic features", "Personal trainer sessions", "Nutrition guidance", "Group classes"]
    },
    {
      "id": 3,
      "name": "Elite Membership",
      "price": "$99/month",
      "features": ["All Pro features", "Unlimited personal training", "Spa access", "Meal prep service"]
    }
  ]
}
```

### 4. Calculate BMI
**POST** `/calculate-bmi`
- Description: Calculate BMI and get health recommendations
- Body:
```json
{
  "height": 170,
  "weight": 70,
  "gender": "Male"
}
```
- Response:
```json
{
  "success": true,
  "data": {
    "bmi": 24.22,
    "category": "Normal weight",
    "recommendation": "Keep maintaining a healthy lifestyle.",
    "gender": "Male"
  }
}
```

## Features Implemented

### ✅ Security Features
- **Helmet**: Security headers
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configured for frontend domain
- **Input Validation**: Sanitized and validated inputs
- **Error Handling**: Comprehensive error middleware

### ✅ Logging & Monitoring
- **Morgan**: HTTP request logging
- **Error Tracking**: Detailed error logs
- **Health Checks**: Server status monitoring

### ✅ Data Validation
- Contact form validation (name, email, message)
- BMI calculation validation (height, weight, gender)
- Email format validation
- Input sanitization

## Environment Variables Required

```env
FRONTEND_URL=http://localhost:5173
PORT=4000
SMTP_SERVICE=gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_MAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

## Setup Instructions

1. Install dependencies: `npm install`
2. Configure environment variables in `.env`
3. Start development server: `npm run dev`
4. Test endpoints using the documentation above

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- 200: Success
- 400: Bad Request (validation errors)
- 401: Unauthorized
- 404: Not Found
- 429: Too Many Requests (rate limited)
- 500: Internal Server Error
