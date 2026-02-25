# 🏋️‍♂️ Gym Website - MERN Stack

A modern, fully-functional gym website built with the MERN stack (MongoDB, Express, React, Node.js) featuring email functionality, BMI calculator, and responsive design.
![image alt](https://github.com/Deepakyadav072/MERM-STACK-GYM-WEBSITE/blob/88f28a2e2df2f5f82379b0f75ccf1d5b64b15b52/MERN_STACK_GYM_WEBSTITE_WITH_EMAIL_FUNCTIONALITY-main/GYM%20WEBSITE.jpeg)
## ⭐️ Features

### 🎯 Frontend Features
- **Modern React UI** with Vite for fast development
- **Responsive Design** that works on all devices
- **BMI Calculator** with health recommendations
- **Contact Form** with email integration
- **Smooth Navigation** between sections
- **Toast Notifications** for user feedback
- **Loading States** for better UX
- **Modern UI Components** using Lucide React icons

### 🚀 Backend Features
- **RESTful API** with Express.js
- **Email Service** with Nodemailer
- **Input Validation** and sanitization
- **Error Handling** middleware
- **Security Features** (Helmet, CORS, Rate Limiting)
- **Request Logging** with Morgan
- **Mock Email Service** for testing
- **API Documentation** included

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Toastify** - Notification system
- **React Spinners** - Loading indicators
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Nodemailer** - Email service
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logger
- **Express Rate Limit** - Rate limiting
- **Dotenv** - Environment variables

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Gmail account (for email functionality)

### 1. Clone Repository
```bash
git clone <repository-url>
cd MERN_STACK_GYM_WEBSTITE_WITH_EMAIL_FUNCTIONALITY-main
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the backend directory:
```env
FRONTEND_URL=http://localhost:5173,http://127.0.0.1:64659
PORT=4000
SMTP_SERVICE=gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_MAIL=your_email@gmail.com
SMTP_PASSWORD=your_gmail_app_password
```

### 4. Frontend Setup
```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
```
Backend will run on: `http://localhost:4000`

### Start Frontend Server
```bash
cd frontend
npm run dev
```
Frontend will run on: `http://localhost:5173`

## 📧 Email Configuration

### For Testing (Mock Email)
The application uses a mock email service by default. Contact forms will work but won't send real emails.

### For Production (Real Email)
1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Gym Website"
   - Copy the 16-character password
3. **Update .env file** with your credentials:
   ```env
   SMTP_MAIL=your_email@gmail.com
   SMTP_PASSWORD=your_16_character_app_password
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:4000/api
```

### Endpoints

#### Health Check
```http
GET /health
```

#### Get Pricing Plans
```http
GET /pricing
```

#### Calculate BMI
```http
POST /calculate-bmi
Content-Type: application/json

{
  "height": 170,
  "weight": 70,
  "gender": "Male"
}
```

#### Send Contact Form
```http
POST /send/mail
Content-Type: application/json

{
  "name": "deepak",
  "email": "dy3890453@gmail.com"
  "message": "I'm interested in personal training"
}
```

## 🎨 Website Sections

1. **Navbar** - Navigation menu
2. **Hero** - Landing section with call-to-action
3. **Workout Sessions** - Exercise programs display
4. **Gallery** - Image gallery
5. **Pricing** - Membership plans
6. **Contact** - Contact form
7. **BMI Calculator** - Health tool
8. **Footer** - Site information

## 🔧 Development

### Available Scripts

#### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

#### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
```

### Project Structure
```
├── backend/
│   ├── middleware/          # Custom middleware
│   ├── utils/              # Utility functions
│   ├── app.js              # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   └── package.json
└── README.md
```

## 🛡️ Security Features

- **Helmet.js** - Security headers
- **CORS** - Configured for frontend domains
- **Rate Limiting** - 100 requests per 15 minutes
- **Input Validation** - Sanitized and validated inputs
- **Error Handling** - Comprehensive error middleware

## 🧪 Testing

### Testing API Endpoints
```powershell
# Health check
Invoke-WebRequest -Uri "http://localhost:4000/api/health" -UseBasicParsing

# Get pricing
Invoke-WebRequest -Uri "http://localhost:4000/api/pricing" -UseBasicParsing

# Calculate BMI
Invoke-WebRequest -Uri "http://localhost:4000/api/calculate-bmi" -Method POST -ContentType "application/json" -Body '{"height":170,"weight":70,"gender":"Male"}' -UseBasicParsing

# Send contact form
Invoke-WebRequest -Uri "http://localhost:4000/api/send/mail" -Method POST -ContentType "application/json" -Body '{"name":"Test User","email":"test@example.com","message":"Test message"}' -UseBasicParsing
```

## 🚀 Deployment

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy the dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
npm start
# Deploy to your hosting service (Heroku, Vercel, etc.)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request


## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure FRONTEND_URL in .env includes your frontend URL
2. **Email Not Sending**: Check Gmail app password configuration
3. **Port Already in Use**: Change PORT in .env file
4. **Dependencies Issues**: Run `npm install` in both frontend and backend

### Support
For issues and questions, please create an issue in the repository.

---

## 🎉 Ready to Use!

Your gym website is now fully functional with:
- ✅ Modern responsive UI
- ✅ Working contact form
- ✅ BMI calculator
- ✅ Secure backend API
- ✅ Email notifications
- ✅ Professional design

**Start building your gym's online presence today!** 💪

