# Kraftworks - Premium Web Development Agency

A modern, premium web development agency website built with React and Node.js. Features a stunning landing page with an interactive contact form connected to a robust backend API.

## 🚀 Features

- **Premium Landing Page** - Modern, responsive design with glassmorphism effects
- **Interactive Contact Form** - Full-featured form with validation and backend integration
- **Backend API** - Express.js REST API with email notifications
- **Form Validation** - Client-side and server-side validation
- **Email Notifications** - Automated email delivery using Nodemailer
- **Responsive Design** - Mobile-first approach, works on all devices
- **Smooth Animations** - Polished UI with fade-in effects and hover states
- **Security** - Helmet.js security headers, CORS configuration, input sanitization

## 📋 Tech Stack

### Frontend
- React 19.2
- Vite 7.3
- CSS3 with custom animations
- Modern ES6+ JavaScript

### Backend
- Node.js with Express.js
- Nodemailer for email delivery
- Express Validator for input validation
- Helmet.js for security
- CORS for cross-origin requests
- Dotenv for environment configuration

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Git
- Gmail account (for email service) or other SMTP service

### 1. Clone the Repository
```bash
git clone https://github.com/karllh13-boop/kraftworks.git
cd kraftworks
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env
```

Edit `.env` and configure your email settings:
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

**Gmail Setup:**
1. Enable 2-factor authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the app password in `EMAIL_PASS`

Start the backend server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:3001`

## 📁 Project Structure

```
kraftworks/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx          # Main application component
│   │   ├── App.css          # Application styles
│   │   ├── ContactForm.jsx  # Contact form component
│   │   ├── ContactForm.css  # Contact form styles
│   │   ├── index.css        # Global styles
│   │   └── main.jsx         # Application entry point
│   ├── public/              # Static assets
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
│
├── backend/                  # Express.js backend API
│   ├── src/
│   │   ├── app.js           # Express app configuration
│   │   ├── server.js        # Server entry point
│   │   ├── routes/
│   │   │   └── contact.routes.js
│   │   ├── controllers/
│   │   │   └── contact.controller.js
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   └── validator.js
│   │   ├── config/
│   │   │   └── email.config.js
│   │   └── utils/
│   │       └── emailService.js
│   ├── .env.example         # Environment template
│   ├── package.json         # Backend dependencies
│   └── README.md            # Backend documentation
│
└── README.md                # This file
```

## 🔌 API Endpoints

### Health Check
```
GET /health
```
Returns server status and timestamp.

### Submit Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'm interested in your services",
  "phone": "555-1234",      // optional
  "company": "Acme Inc"     // optional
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

## 🧪 Testing

### Frontend Testing
1. Start the frontend development server
2. Navigate to `http://localhost:5173`
3. Test the contact form with various inputs
4. Verify validation messages appear correctly
5. Test form submission (requires backend running)

### Backend Testing
1. Start the backend server
2. Test health endpoint: `curl http://localhost:3001/health`
3. Test contact endpoint with valid data
4. Test validation with invalid data
5. Verify email delivery

### Integration Testing
1. Start both frontend and backend servers
2. Fill out the contact form on the website
3. Submit the form
4. Verify success message appears
5. Check that email was received at configured business email

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update environment variables for production API URL

### Backend Deployment (Railway/Render/Heroku)
1. Set environment variables in your hosting platform
2. Set `NODE_ENV=production`
3. Configure production email service (SendGrid, AWS SES, etc.)
4. Update `FRONTEND_URL` to your production domain
5. Deploy the backend directory

### Environment Variables for Production
- Use a production-ready email service (SendGrid, AWS SES, Mailgun)
- Set strong CORS policies
- Use HTTPS for all connections
- Configure proper error logging
- Set up monitoring and alerts

## 🔒 Security

- **Helmet.js** - Security headers to protect against common vulnerabilities
- **CORS** - Configured to allow only specified frontend origin
- **Input Validation** - Server-side validation using express-validator
- **Input Sanitization** - Automatic sanitization of user inputs
- **Environment Variables** - Sensitive data stored in .env files
- **Error Handling** - Errors don't expose internal implementation details

## 📝 Development Workflow

### Creating a New Feature
```bash
# Create a new branch from master
git checkout master
git pull origin master
git checkout -b feature/your-feature-name

# Make your changes
# ...

# Commit and push
git add .
git commit -m "Add your feature description"
git push -u origin feature/your-feature-name

# Create a pull request on GitHub
```

### Code Style
- Use ES6+ features
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Write descriptive commit messages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

ISC

## 👥 Contact

For questions or support, please contact hello@kraftworks.dev

---

Built with ❤️ by Kraftworks
