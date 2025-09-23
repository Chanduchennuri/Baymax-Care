# API Keys for BaymaxCare Production

## Required API Keys (for production features)

### 1. OpenAI API (for AI Chat)
```env
OPENAI_API_KEY=sk-your-openai-api-key-here
```

### 2. Google Maps API (for Emergency Location)
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key

GEMINI_API_KEY=your-gemini-api-key-here
```

### 3. Payment Gateways
```env
# Razorpay (India)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

# Stripe (International)
STRIPE_PUBLISHABLE_KEY=pk_your-stripe-publishable-key
STRIPE_SECRET_KEY=sk_your-stripe-secret-key
```

### 4. Cloud Storage (for file uploads)
```env
# AWS S3
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name

# Or Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 5. Database (for user data)
```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/baymaxcare

# PostgreSQL
DATABASE_URL=postgresql://username:password@localhost:5432/baymaxcare
```

### 6. Authentication
```env
# NextAuth.js
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-nextauth-secret

# Firebase (alternative)
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
```

## How to Get API Keys

### OpenAI API Key
1. Go to https://platform.openai.com/
2. Sign up/Login
3. Go to API Keys section
4. Create new secret key
5. Copy the key (starts with `sk-`)

### Google Maps API Key
1. Go to https://console.cloud.google.com/
2. Create new project or select existing
3. Enable Maps JavaScript API
4. Go to Credentials → Create API Key
5. Restrict the key to your domain

### Razorpay Keys
1. Go to https://razorpay.com/
2. Sign up for merchant account
3. Go to Settings → API Keys
4. Generate Test/Live keys

### Stripe Keys
1. Go to https://stripe.com/
2. Create account
3. Go to Developers → API Keys
4. Copy Publishable and Secret keys

## Environment Variables Setup

Create `.env.local` file in your project root:
```env
# Copy the keys above here
OPENAI_API_KEY=sk-your-key-here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-maps-key
# ... etc
```

## Security Notes
- Never commit API keys to Git
- Use environment variables for all secrets
- Restrict API keys to specific domains/IPs
- Rotate keys regularly
- Use different keys for development/production
