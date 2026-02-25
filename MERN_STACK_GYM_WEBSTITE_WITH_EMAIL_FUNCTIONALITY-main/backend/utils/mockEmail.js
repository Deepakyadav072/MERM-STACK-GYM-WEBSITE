export const sendEmail = async (options) => {
  // Mock email service for testing
  console.log('📧 Mock Email Service');
  console.log('To:', options.email);
  console.log('Subject:', options.subject);
  console.log('Message:', options.message);
  console.log('From User:', options.userEmail);
  console.log('📨 NOTE: This is a mock email. To receive real emails, configure Gmail credentials in .env');
  
  // Simulate email sending delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate success
  return true;
};
