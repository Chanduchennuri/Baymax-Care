# BaymaxCare - Enterprise Medical AI Platform

## 🏥 Overview

BaymaxCare is an enterprise-grade medical AI platform that combines cutting-edge artificial intelligence with traditional Ayurvedic medicine to provide comprehensive healthcare solutions. Built with Next.js 14 and powered by Google's Gemini, it offers real-time medical consultation, visual diagnosis, and emergency response capabilities.

## 🚀 Key Features

### Core Medical AI
- **AI-Powered Chat**: Advanced conversational AI for medical consultations with real-time symptom analysis
- **Visual Diagnosis**: Image-based diagnosis using computer vision and AI pattern recognition
- **Emergency Response**: Critical symptom detection with automatic emergency protocols
- **Confidence Scoring**: AI analysis with confidence levels and risk assessment

### Ayurvedic Integration
- **Traditional Medicine**: AI-enhanced Ayurvedic recommendations and herbal medicine
- **Dosha Analysis**: Personalized treatment based on Vata, Pitta, and Kapha constitution
- **Seasonal Insights**: AI-powered seasonal health recommendations
- **Herb Database**: Comprehensive medicinal herb knowledge base

### Enterprise Features
- **Real-time Case Studies**: AI-generated medical case studies for training and reference
- **Comprehensive Documentation**: Detailed API documentation and usage guides
- **Scalable Architecture**: Built for enterprise deployment and high availability
- **Security First**: Secure API key management and data protection

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **AI Integration**: Google Gemini 1.5 Flash
- **UI Components**: Heroicons, React Hot Toast
- **File Handling**: React Dropzone
- **Deployment**: Vercel-ready with optimized build

## ⚡ Quick Start

### Prerequisites
- Node.js 18+ 
- Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/baymaxcare.git
   cd baymaxcare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp env.local.example .env.local
   ```
   
   Add your Gemini API key to `.env.local`:
   ```env
   GEMINI_API_KEY=your-gemini-api-key-here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔑 API Configuration

### Required API Keys

| Service | Purpose | Required |
|---------|---------|----------|
| Gemini API | AI chat and diagnosis | ✅ Yes |
| Google Maps | Emergency location | ⚠️ Optional |
| Payment Gateways | Consultations/donations | ⚠️ Optional |

### Getting Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Sign up or login to your account
3. Navigate to "API Keys" section
4. Create a new secret key
5. Copy the key
6. Add to your `.env.local` file

## 📚 Documentation

Access comprehensive documentation within the app:
- Navigate to **Documentation** in the main menu
- View API endpoints and integration guides
- Explore real-time case studies
- Learn about Ayurvedic medicine integration

## 📁 Project Structure

```
baymaxcare-web/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   ├── chat/             # AI Chat page
│   ├── emergency/         # Emergency response page
│   ├── ayurveda/         # Ayurvedic wellness page
│   ├── diagnosis/        # Diagnosis interface page
│   ├── prescriptions/    # Prescription management page
│   ├── news/            # Health news page
│   └── payments/        # Payment integration page
├── components/           # React components
│   ├── Navigation.tsx   # Main navigation
│   ├── MainLayout.tsx  # Layout wrapper
│   ├── Dashboard.tsx   # Dashboard component
│   ├── AIChat.tsx     # AI chat interface
│   ├── EmergencyResponse.tsx # Emergency features
│   ├── AyurvedicWellness.tsx # Ayurvedic content
│   ├── DiagnosisInterface.tsx # Media upload & analysis
│   ├── PrescriptionManagement.tsx # Medication tracking
│   ├── HealthNews.tsx  # News aggregation
│   └── PaymentIntegration.tsx # Payment processing
├── public/              # Static assets
├── package.json         # Dependencies
├── tailwind.config.js  # Tailwind configuration
├── next.config.js      # Next.js configuration
└── README.md           # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones for main actions and branding
- **Secondary**: Gray tones for neutral elements
- **Success**: Green for positive actions and health indicators
- **Warning**: Yellow for caution and attention
- **Danger**: Red for emergency and critical actions

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Responsive design with mobile-first approach
- Consistent spacing and border radius
- Smooth transitions and hover effects
- Accessible color contrast ratios

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configurations:

```env
NEXT_PUBLIC_APP_NAME=BaymaxCare
NEXT_PUBLIC_API_URL=your-api-url
# Add other environment variables as needed
```

### Tailwind CSS
The project uses Tailwind CSS with custom configuration for:
- Extended color palette
- Custom animations
- Component classes
- Responsive breakpoints

## 🚀 Deployment

### Vercel Deployment

1. **Connect to Vercel**:
   - Push your code to GitHub
   - Connect your repository to Vercel
   - Configure build settings

2. **Build Configuration**:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Environment Variables**:
   - Add environment variables in Vercel dashboard
   - Configure production settings

4. **Deploy**:
   - Automatic deployments on push to main branch
   - Preview deployments for pull requests

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📱 Features Overview

### Dashboard
- Health metrics overview
- Quick action buttons
- Recent activity feed
- Health tips and reminders

### AI Chat
- Conversational health assistant
- Symptom analysis and recommendations
- Voice input support (simulated)
- Quick question templates

### Emergency Response
- One-touch emergency calling
- Location sharing
- Medical information storage
- Emergency contact management

### Ayurvedic Wellness
- Dosha assessment tools
- Traditional practices and tips
- Ayurvedic recipes
- Practitioner consultations

### Diagnosis Interface
- Media upload (images, videos, documents)
- AI-powered symptom analysis
- Diagnosis history tracking
- Medical disclaimer and safety

### Prescription Management
- Medication tracking
- Reminder system
- Dosage management
- History and compliance tracking

### Health News
- Curated health articles
- Category filtering
- Bookmarking system
- Newsletter subscription

### Payment Integration
- Consultation booking
- Charitable donations
- Payment history
- Secure transaction processing

## 🔒 Security & Privacy

- **Data Encryption**: All sensitive data is encrypted
- **Privacy Compliance**: GDPR-ready data handling
- **Secure Payments**: PCI DSS compliant payment processing
- **Medical Disclaimer**: Clear disclaimers for AI-generated content

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation and FAQ

## 🔮 Future Enhancements

- **Real AI Integration**: Connect to actual AI health models
- **Telemedicine**: Video consultation integration
- **Wearable Integration**: Health device connectivity
- **Multi-language Support**: Internationalization
- **Advanced Analytics**: Health trend analysis
- **Community Features**: User forums and support groups

---

**Disclaimer**: This application is for educational and demonstration purposes. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.

