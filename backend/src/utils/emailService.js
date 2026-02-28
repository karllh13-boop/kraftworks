import nodemailer from 'nodemailer';
import { emailConfig, businessEmail } from '../config/email.config.js';

// Create reusable transporter
let transporter = null;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport(emailConfig);
  }
  return transporter;
};

export const sendContactEmail = async ({ name, email, message, phone, company }) => {
  try {
    const transport = getTransporter();

    // Email to business
    const mailOptions = {
      from: `"Kraftworks Contact Form" <${emailConfig.auth.user}>`,
      to: businessEmail,
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            ${phone ? `<p style="margin: 10px 0;"><strong>Phone:</strong> ${phone}</p>` : ''}
            ${company ? `<p style="margin: 10px 0;"><strong>Company:</strong> ${company}</p>` : ''}
          </div>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Message:</strong></p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">
              ${message}
            </div>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>This email was sent from the Kraftworks contact form.</p>
            <p>Received: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ''}
${company ? `Company: ${company}` : ''}

Message:
${message}

---
Received: ${new Date().toLocaleString()}
      `
    };

    const info = await transport.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return info;

  } catch (error) {
    console.error('❌ Email sending failed:', error);
    throw new Error('Failed to send email. Please try again later.');
  }
};

// Verify email configuration on startup
export const verifyEmailConfig = async () => {
  try {
    const transport = getTransporter();
    await transport.verify();
    console.log('✅ Email service is ready');
    return true;
  } catch (error) {
    console.warn('⚠️  Email service verification failed:', error.message);
    console.warn('⚠️  Contact form will not work until email is configured');
    return false;
  }
};
