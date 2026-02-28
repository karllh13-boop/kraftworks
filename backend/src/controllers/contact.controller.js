import { validationResult } from 'express-validator';
import { sendContactEmail } from '../utils/emailService.js';

export const submitContactForm = async (req, res, next) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, message, phone, company } = req.body;

    // Send email
    await sendContactEmail({
      name,
      email,
      message,
      phone,
      company
    });

    // Success response
    res.status(200).json({
      success: true,
      message: 'Thank you for your message! We\'ll get back to you soon.'
    });

  } catch (error) {
    console.error('Contact form error:', error);
    next(error);
  }
};
