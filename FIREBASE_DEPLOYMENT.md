# 🚀 Firebase Deployment Guide for Alliance Cargo

## 📍 **Where to Put Your API Keys**

### 1. **Environment Variables Location**
Your Firebase API keys go in the `.env` file located at:
```
/Users/mac/Desktop/alliancecargo/.env
```

### 2. **Required Firebase Configuration**
Open the `.env` file and replace the placeholder values with your actual Firebase project credentials:

```env
# Firebase Configuration - REPLACE WITH YOUR ACTUAL VALUES
VITE_FIREBASE_API_KEY=AIzaSyC-your-actual-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-actual-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

## 🔧 **How to Get Your Firebase Credentials**

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select existing project
3. Follow the setup wizard

### Step 2: Add Web App
1. In your Firebase project, click the web icon `</>`
2. Register your app with name "Alliance Cargo"
3. Copy the configuration object

### Step 3: Extract Values
From the Firebase config object, copy these values to your `.env`:
```javascript
// Firebase gives you this config object:
const firebaseConfig = {
  apiKey: "AIzaSyC...",           // → VITE_FIREBASE_API_KEY
  authDomain: "project.firebaseapp.com", // → VITE_FIREBASE_AUTH_DOMAIN
  projectId: "your-project-id",   // → VITE_FIREBASE_PROJECT_ID
  storageBucket: "project.appspot.com", // → VITE_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456789", // → VITE_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:123:web:abc123",     // → VITE_FIREBASE_APP_ID
  measurementId: "G-XXXXXXXXX"   // → VITE_FIREBASE_MEASUREMENT_ID
};
```

## 🚀 **Deployment Steps**

### Prerequisites
1. Install Firebase CLI globally:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

### Deploy Your Website

1. **Initialize Firebase in your project:**
   ```bash
   cd /Users/mac/Desktop/alliancecargo
   firebase init hosting
   ```
   
   When prompted:
   - Select your Firebase project
   - Set public directory to: `dist`
   - Configure as single-page app: `Yes`
   - Set up automatic builds: `No`

2. **Build and Deploy:**
   ```bash
   npm run deploy
   ```
   
   Or manually:
   ```bash
   npm run build
   firebase deploy
   ```

## 📁 **File Structure for Environment Variables**

```
/Users/mac/Desktop/alliancecargo/
├── .env                    # ← YOUR API KEYS GO HERE
├── .env.example           # Template file
├── src/
│   ├── lib/
│   │   └── firebase.ts    # Uses the .env variables
│   └── vite-env.d.ts     # TypeScript definitions
├── firebase.json          # Firebase hosting config
└── .gitignore            # Excludes .env from git
```

## 🔒 **Security Notes**

1. **Never commit `.env` to git** - it's already in `.gitignore`
2. **Use `.env.example`** as a template for team members
3. **All variables must start with `VITE_`** for Vite to expose them
4. **Firebase API keys are safe to expose** in frontend apps

## 🌐 **After Deployment**

Your website will be available at:
```
https://your-project-id.web.app
```
or
```
https://your-project-id.firebaseapp.com
```

## 🛠️ **Available Scripts**

```bash
npm run dev              # Start development server
npm run build           # Build for production
npm run deploy          # Build and deploy to Firebase
npm run firebase:init   # Initialize Firebase
npm run firebase:serve  # Test locally with Firebase
```

## 🔍 **Troubleshooting**

### Environment Variables Not Working?
1. Restart your dev server after changing `.env`
2. Ensure variables start with `VITE_`
3. Check for typos in variable names

### Build Errors?
1. Run `npm run build` to check for TypeScript errors
2. Fix any linting issues with `npm run lint`

### Deployment Issues?
1. Ensure you're logged into Firebase: `firebase login`
2. Check your Firebase project is selected: `firebase use --add`
3. Verify `dist` folder exists after build

---

**Your Alliance Cargo website is ready for Firebase deployment!** 🚛🔥
