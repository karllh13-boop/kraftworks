# Kraftworks Backend API

Backend API server for the Kraftworks contact form.

## Features

- Express.js REST API
- Contact form submission endpoint
- Email notifications using Nodemailer
- Input validation with express-validator
- CORS support for frontend integration
- Security headers with Helmet
- Error handling middleware
- Health check endpoint

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from template:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```env
PORT=3001
NODE_ENV=development

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Business Email (where submissions are sent)
BUSINESS_EMAIL=hello@kraftworks.dev

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### Gmail Setup

To use Gmail for sending emails:
1. Enable 2-factor authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the app password in `EMAIL_PASS`

## Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Submit Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'm interested in your services",
  "phone": "555-1234" (optional),
  "company": "Acme Inc" (optional)
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Thank you for your message! We'll get back to you soon."
}
```

**Error Response (400):**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Email is required",
      "param": "email"
    }
  ]
}
```

## Validation Rules

- **name**: Required, 2-100 characters
- **email**: Required, valid email format
- **message**: Required, 10-5000 characters
- **phone**: Optional, max 20 characters
- **company**: Optional, max 100 characters

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── email.config.js      # Email configuration
│   ├── controllers/
│   │   └── contact.controller.js # Contact form logic
│   ├── middleware/
│   │   ├── errorHandler.js      # Error handling
│   │   └── validator.js         # Input validation
│   ├── routes/
│   │   └── contact.routes.js    # API routes
│   ├── utils/
│   │   └── emailService.js      # Email sending utility
│   ├── app.js                   # Express app setup
│   └── server.js                # Server entry point
├── .env.example                 # Environment template
├── .gitignore
└── package.json
```

## Security

- Helmet.js for security headers
- CORS configured for specific frontend origin
- Input validation and sanitization
- Environment variables for sensitive data
- Error messages don't expose internal details

## Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Configure production email service (SendGrid, AWS SES, etc.)
3. Update `FRONTEND_URL` to production domain
4. Use process manager (PM2, systemd) for reliability
5. Set up reverse proxy (nginx) for SSL/TLS

## Troubleshooting

**Email not sending:**
- Verify email credentials in `.env`
- Check if Gmail App Password is correct
- Ensure 2FA is enabled on Gmail account
- Check server logs for specific error messages

**CORS errors:**
- Verify `FRONTEND_URL` matches your frontend URL exactly
- Check browser console for specific CORS error details
