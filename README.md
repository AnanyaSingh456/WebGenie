# WebGenie - AI-Powered Website Builder

WebGenie is a cutting-edge AI-powered website builder that transforms natural language prompts into production-ready, fully responsive websites. Built with React, Node.js, and advanced AI integration, it enables users to create professional websites without writing code.

## ✨ Features

- **AI-Powered Generation**: Convert natural language descriptions into fully functional websites
- **Responsive Design**: Every generated website works perfectly on mobile, tablet, and desktop
- **Real-time Editing**: Monaco editor for live code modifications
- **One-Click Deployment**: Instantly deploy websites with unique URLs
- **Credit-Based System**: Flexible pricing plans with credits for website generation
- **Google Authentication**: Secure OAuth integration
- **Modern Tech Stack**: React 18, Node.js, MongoDB, Stripe, Tailwind CSS

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- MongoDB
- Firebase project (for authentication)
- Stripe account (for payments)
- OpenRouter API key (for AI generation)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 2.websiteBuilder
   ```

2. **Install dependencies**
   ```bash
   # Client dependencies
   cd client
   npm install
   
   # Server dependencies
   cd ../server
   npm install
   ```

3. **Environment Setup**
   
   **Client (.env)**
   ```
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   ```
   
   **Server (.env)**
   ```
   MONGODB_URL=mongodb://localhost:27017/webgenie
   JWT_SECRET=your_jwt_secret
   OPENROUTER_API_KEY=your_openrouter_api_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start the application**
   ```bash
   # Start server (in server directory)
   npm run dev
   
   # Start client (in client directory)
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000

## 🏗️ Architecture

### Frontend (React + Vite)
- **React 18** with hooks and modern patterns
- **Redux Toolkit** for state management
- **Tailwind CSS** for styling
- **Monaco Editor** for code editing
- **Firebase** for authentication
- **Motion** for animations

### Backend (Node.js + Express)
- **Express.js** RESTful API
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Stripe** for payment processing
- **OpenRouter AI** for website generation

### Database Schema
- **Users**: Authentication, credits, subscription plans
- **Websites**: Generated code, conversation history, deployment status

## 💡 Usage

1. **Sign Up**: Use Google OAuth to create an account
2. **Generate Website**: Describe your desired website in natural language
3. **Edit & Refine**: Use the Monaco editor to make custom changes
4. **Deploy**: Publish your website with a unique URL
5. **Manage Credits**: Upgrade your plan for more generation credits

## 🎯 AI Generation Process

The AI generation follows a sophisticated prompt engineering approach:

- **Responsive-First**: Every website is mobile-first by default
- **Modern Design**: 2026-2027 design standards with smooth animations
- **SPA Architecture**: Single-page applications with JavaScript navigation
- **Production Ready**: Clean, maintainable code without dependencies
- **Business Content**: Real content instead of placeholder text

## 💳 Pricing Plans

- **Free**: 100 credits (1-2 websites)
- **Pro**: ₹499 for 500 credits (10 websites)
- **Enterprise**: ₹1,499 for 1,000 credits (20 websites)

Each website generation costs 50 credits, and each modification costs 25 credits.

## 🔧 Development

### Project Structure
```
2.websiteBuilder/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── redux/         # State management
│   │   └── hooks/         # Custom hooks
│   └── public/            # Static assets
└── server/                # Node.js backend
    ├── config/            # Configuration files
    ├── controllers/       # Route controllers
    ├── models/            # Database models
    ├── routes/           # API routes
    ├── middlewares/      # Express middleware
    └── utils/            # Utility functions
```

### Key Technologies

- **Frontend**: React, Vite, Redux Toolkit, Tailwind CSS, Firebase
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT
- **AI**: OpenRouter API with DeepSeek model
- **Payments**: Stripe with webhooks
- **Deployment**: Custom deployment system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 API Documentation

### Authentication
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/logout` - Logout user

### Users
- `GET /api/user/me` - Get current user

### Websites
- `POST /api/website/generate` - Generate new website
- `POST /api/website/update/:id` - Update existing website
- `GET /api/website/get-all` - Get all user websites
- `GET /api/website/get-by-id/:id` - Get specific website
- `GET /api/website/deploy/:id` - Deploy website

### Billing
- `POST /api/billing` - Create payment session

## 🔒 Security Features

- JWT-based authentication
- Secure cookie handling
- CORS protection
- Input validation and sanitization
- Stripe webhook signature verification

## 🌟 Future Enhancements

- [ ] Template library
- [ ] Custom domain support
- [ ] Team collaboration features
- [ ] Advanced AI editing capabilities
- [ ] Analytics dashboard
- [ ] SEO optimization tools

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- OpenRouter AI for powerful generation capabilities
- Firebase for seamless authentication
- Stripe for reliable payment processing
- Vite for fast development experience

---

**Built with ❤️ by Ananya Singh**
