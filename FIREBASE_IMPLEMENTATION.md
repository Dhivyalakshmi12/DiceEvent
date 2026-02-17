# 🔥 Complete Firebase Implementation Guide

## Quick Start Summary

1. **Create Firebase Project** → Get config
2. **Enable Firestore** → Set up database
3. **Enable Storage** → For images
4. **Import Questions** → Use script or manual
5. **Update HTML** → Add your config
6. **Deploy** → Host or run locally

---

## STEP 1: Create Firebase Project (5 minutes)

### 1.1 Create Project
1. Visit https://console.firebase.google.com/
2. Click **"Add project"**
3. Name: `dice-of-destiny`
4. Continue → Enable/Disable Analytics → Create

### 1.2 Enable Firestore
1. Left menu → **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for now)
4. Select location (closest to you)
5. Click **Enable**

### 1.3 Enable Storage
1. Left menu → **Storage**
2. Click **"Get started"**
3. Keep default rules → **Next**
4. Choose location → **Done**

### 1.4 Get Web Config
1. Click ⚙️ (Settings) → **Project settings**
2. Scroll to "Your apps"
3. Click **Web icon** `</>`
4. Nickname: `dice-game`
5. **Copy the config** ← YOU NEED THIS!
6. Click **Continue to console**

---

## STEP 2: Set Up Security Rules

### Firestore Rules (Development)
1. Go to **Firestore Database** → **Rules** tab
2. Paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

3. Click **Publish**

**⚠️ Note:** These rules are for testing. For production, use stricter rules!

### Storage Rules (Development)
1. Go to **Storage** → **Rules** tab
2. Paste this:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

3. Click **Publish**

---

## STEP 3: Upload Images to Firebase Storage

### Method 1: Using Console (Easy)

1. Go to **Storage** in Firebase Console
2. Create folder: `question-images`
3. Click **Upload file**
4. Select your images
5. After upload, click each image
6. Copy the **download URL**
7. Use this URL in your questions

### Method 2: Using Web Interface

I'll include an upload tool in the HTML files!

---

## STEP 4: Import Questions to Firestore

### Option A: Using Import Script (Recommended)

**Prerequisites:**
- Node.js installed
- Your JSON question files ready

**Steps:**

1. **Download Service Account Key:**
   - Firebase Console → ⚙️ Settings → **Service accounts**
   - Click **"Generate new private key"**
   - Save as `serviceAccountKey.json` in your project folder

2. **Install dependencies:**
```bash
npm install
```

3. **Run the import script:**

**Interactive mode:**
```bash
npm run import
```

**Batch mode:**
```bash
npm run import-all
```

**Or manually:**
```bash
node firebase-import.js sample-green-questions.json sample-yellow-questions.json sample-red-questions.json
```

### Option B: Manual Import (Small datasets)

1. Go to **Firestore Database**
2. Click **"Start collection"**
3. Collection ID: `green_questions`
4. Add document with fields:
   - `question` (string): "Your question here"
   - `imageUrl` (string): "https://..."
   - `answer` (string): "Correct answer"
   - `isActive` (boolean): true
5. Click **Save**
6. Repeat for all questions

---

## STEP 5: Configure Your HTML File

### Edit `dice-of-destiny-firebase.html`

1. **Open the file** in a text editor
2. **Find this section** (around line 500):

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

3. **Replace with YOUR config** from Step 1.4

Example:
```javascript
const firebaseConfig = {
    apiKey: "AIzaSyC1234567890abcdefghijk",
    authDomain: "dice-of-destiny-12345.firebaseapp.com",
    projectId: "dice-of-destiny-12345",
    storageBucket: "dice-of-destiny-12345.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abc123def456"
};
```

4. **Save the file**

---

## STEP 6: Test Your Game

### Local Testing

1. **Open HTML file** directly in browser:
   - Right-click `dice-of-destiny-firebase.html`
   - Open with → Chrome/Firefox

2. **Or use local server:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (install http-server first)
npx http-server
```

3. **Visit:** http://localhost:8000

### Check if Working

✅ You should see: "Loading questions from Firebase..."
✅ Then: Game loads with lot boxes
✅ Click a lot → Question appears
✅ Questions don't repeat

❌ If error: Check browser console (F12) for details

---

## STEP 7: Deploy (Optional)

### Option A: Firebase Hosting (Free)

1. **Install Firebase CLI:**
```bash
npm install -g firebase-tools
```

2. **Login:**
```bash
firebase login
```

3. **Initialize hosting:**
```bash
firebase init hosting
```
- Choose existing project
- Public directory: `.` (current directory)
- Single-page app: No
- Overwrite index.html: No

4. **Deploy:**
```bash
firebase deploy --only hosting
```

5. **Your game is live!** 
   - URL: `https://your-project.web.app`

### Option B: Other Hosting

Upload these files to any web host:
- `dice-of-destiny-firebase.html`
- Rename to `index.html` if needed

---

## JSON File Formats

### Green Zone Questions
```json
[
  {
    "question": "What landmark is this?",
    "image": "https://storage.googleapis.com/your-bucket/image.jpg",
    "answer": "Eiffel Tower"
  }
]
```

### Yellow Zone Questions
```json
[
  {
    "question": "The Earth is flat.",
    "answer": false
  }
]
```

### Red Zone Questions
```json
[
  {
    "question": "What is 2+2?",
    "options": ["3", "4", "5", "6"],
    "correctIndex": 1
  }
]
```

---

## Firestore Database Structure

```
Collections:
├── green_questions
│   └── [auto-generated-id]
│       ├── question: string
│       ├── imageUrl: string
│       ├── answer: string
│       └── isActive: boolean
│
├── yellow_questions
│   └── [auto-generated-id]
│       ├── question: string
│       ├── answer: boolean
│       └── isActive: boolean
│
├── red_questions
│   └── [auto-generated-id]
│       ├── question: string
│       ├── options: array
│       ├── correctIndex: number
│       └── isActive: boolean
│
└── used_questions
    └── [session-id]
        ├── green: array
        ├── yellow: array
        └── red: array
```

---

## Troubleshooting

### "Loading questions from Firebase..." forever

**Solution:**
1. Check Firebase config is correct
2. Check Firestore rules allow read
3. Open browser console (F12) for errors
4. Verify questions exist in Firestore

### "No questions available"

**Solution:**
1. Go to Firestore Database
2. Check collections exist: green_questions, yellow_questions, red_questions
3. Check documents have `isActive: true`
4. Try adding a test question manually

### Images not loading

**Solution:**
1. Check image URLs are public
2. Verify Storage rules allow read
3. Use full URL from Firebase Storage
4. Make sure image exists at that URL

### Import script errors

**Solution:**
1. Check `serviceAccountKey.json` is in same folder
2. Verify JSON files are valid (use jsonlint.com)
3. Run `npm install` first
4. Check Node.js version (need 14+)

---

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Import questions (interactive)
npm run import

# Import all at once
npm run import-all

# Start local server
python -m http.server 8000

# Deploy to Firebase
firebase deploy --only hosting
```

---

## What You Have

📄 **dice-of-destiny-firebase.html** - Main game file
📄 **firebase-import.js** - Import script
📄 **package.json** - Dependencies
📄 **sample-*.json** - Example questions
📄 **FIREBASE_SETUP_GUIDE.md** - Setup steps
📄 **This file** - Implementation guide

---

## Next Steps

1. ✅ Create Firebase project
2. ✅ Get Firebase config
3. ✅ Update HTML file with config
4. ✅ Import questions
5. ✅ Test locally
6. ✅ Deploy (optional)

**That's it! Your game is ready!** 🎉

Need help? Check troubleshooting section above!
