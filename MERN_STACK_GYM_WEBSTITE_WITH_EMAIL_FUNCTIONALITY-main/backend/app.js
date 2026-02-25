import express from "express";
import { config } from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { sendEmail } from "./utils/sendEmail.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { validateRequest } from "./middleware/validation.js";

// Check if we have real email credentials
const hasRealEmailCredentials = process.env.SMTP_MAIL && 
                                process.env.SMTP_PASSWORD && 
                                process.env.SMTP_MAIL !== 'your_email@gmail.com';

// Use mock email service if no real credentials
if (!hasRealEmailCredentials) {
  console.log('📧 Using mock email service (no real credentials found)');
  const { sendEmail: mockSendEmail } = await import("./utils/mockEmail.js");
  global.sendEmail = mockSendEmail;
}

const app = express();
const router = express.Router();

config();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  }
});
app.use('/api', limiter);

// Logging middleware
app.use(morgan('combined'));

app.use(
  cors({
    origin: process.env.FRONTEND_URL.split(','),
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

router.post("/send/mail", validateRequest.contact, async (req, res, next) => {
  const { name, email, message } = req.body;
  
  try {
    // Use appropriate email service
    const emailService = global.sendEmail || sendEmail;
    
    await emailService({
      email: "dy3890453@gmail.com", // Send to your actual Gmail
      subject: `New Contact Form Message from ${name}`,
      message: message,
      userEmail: email,
    });
    
    res.status(200).json({
      success: true,
      message: "Message Sent Successfully. We'll get back to you soon!",
    });
  } catch (error) {
    console.error("Email sending error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again later.",
    });
  }
});

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running",
    timestamp: new Date().toISOString(),
  });
});

// Get gym classes/pricing info
router.get("/pricing", (req, res) => {
  res.status(200).json({
    success: true,
    data: [
      {
        id: 1,
        name: "Basic Membership",
        price: "$29/month",
        features: ["Access to gym equipment", "Basic workout plans", "Locker room access"]
      },
      {
        id: 2,
        name: "Pro Membership",
        price: "$49/month",
        features: ["All Basic features", "Personal trainer sessions", "Nutrition guidance", "Group classes"]
      },
      {
        id: 3,
        name: "Elite Membership",
        price: "$99/month",
        features: ["All Pro features", "Unlimited personal training", "Spa access", "Meal prep service"]
      }
    ]
  });
});

// BMI calculation endpoint
router.post("/calculate-bmi", validateRequest.bmi, (req, res) => {
  const { height, weight, gender } = req.body;
  
  const heightInMeters = height / 100;
  const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
  
  let category, recommendation;
  if (bmiValue < 18.5) {
    category = "Underweight";
    recommendation = "Consider seeking advice from a healthcare provider.";
  } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
    category = "Normal weight";
    recommendation = "Keep maintaining a healthy lifestyle.";
  } else if (bmiValue >= 25 && bmiValue < 29.9) {
    category = "Overweight";
    recommendation = "Consider seeking advice from a healthcare provider.";
  } else {
    category = "Obese";
    recommendation = "It is recommended to seek advice from a healthcare specialist.";
  }
  
  res.status(200).json({
    success: true,
    data: {
      bmi: parseFloat(bmiValue),
      category,
      recommendation,
      gender
    }
  });
});

app.use('/api', router);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server listening at port ${process.env.PORT}`);
});
