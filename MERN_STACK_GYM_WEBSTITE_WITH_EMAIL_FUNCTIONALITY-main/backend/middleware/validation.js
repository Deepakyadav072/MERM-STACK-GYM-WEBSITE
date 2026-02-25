export const validateRequest = {
  contact: (req, res, next) => {
    const { name, email, message } = req.body;
    
    // Name validation
    if (!name || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters long'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }
    
    // Message validation
    if (!message || message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long'
      });
    }
    
    next();
  },
  
  bmi: (req, res, next) => {
    const { height, weight, gender } = req.body;
    
    // Height validation (cm)
    if (!height || height < 50 || height > 300) {
      return res.status(400).json({
        success: false,
        message: 'Height must be between 50 and 300 cm'
      });
    }
    
    // Weight validation (kg)
    if (!weight || weight < 20 || weight > 500) {
      return res.status(400).json({
        success: false,
        message: 'Weight must be between 20 and 500 kg'
      });
    }
    
    // Gender validation
    if (!gender || !['Male', 'Female'].includes(gender)) {
      return res.status(400).json({
        success: false,
        message: 'Gender must be either Male or Female'
      });
    }
    
    next();
  }
};
