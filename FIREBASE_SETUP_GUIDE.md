# 🔥 Firebase Setup Guide for Dice of Destiny

## Complete Step-by-Step Firebase Integration

---

## Part 1: Firebase Project Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `dice-of-destiny` (or your choice)
4. Click **Continue**
5. **Google Analytics**: You can enable or disable (optional)
6. Click **Create project**
7. Wait for project creation, then click **Continue**

---

### Step 2: Enable Firestore Database

1. In Firebase Console, click **"Firestore Database"** in left sidebar
2. Click **"Create database"**
3. Choose **"Start in production mode"** or **"Test mode"**
   - **Test mode** (for development): Allows read/write for 30 days
   - **Production mode**: Requires security rules (we'll set up later)
4. Choose your **Cloud Firestore location** (select closest to your users)
5. Click **Enable**

---

### Step 3: Get Firebase Configuration

1. Click the **gear icon** ⚙️ next to "Project Overview"
2. Click **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon** `</>`
5. Enter app nickname: `dice-of-destiny-game`
6. Click **"Register app"**
7. **Copy the Firebase configuration** - you'll need this!

It looks like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx"
};
```

8. Click **"Continue to console"**

---

### Step 4: Set Up Firebase Storage (for Images)

1. In Firebase Console, click **"Storage"** in left sidebar
2. Click **"Get started"**
3. Click **"Next"** (keep default security rules for now)
4. Choose your **Storage location** (same as Firestore)
5. Click **"Done"**

---

## Part 2: Firestore Database Structure

### Collection Structure

Firebase uses **Collections** (like tables) and **Documents** (like rows).

```
dice_of_destiny (database)
├── green_questions (collection)
│   ├── question_1 (document)
│   │   ├── question: "What is shown in this image?"
│   │   ├── imageUrl: "https://..."
│   │   ├── answer: "Eiffel Tower"
│   │   └── isActive: true
│   └── question_2 (document)
│
├── yellow_questions (collection)
│   ├── question_1 (document)
│   │   ├── question: "The sky is blue."
│   │   ├── answer: true
│   │   └── isActive: true
│   └── question_2 (document)
│
├── red_questions (collection)
│   ├── question_1 (document)
│   │   ├── question: "What is 2+2?"
│   │   ├── options: ["3", "4", "5", "6"]
│   │   ├── correctIndex: 1
│   │   └── isActive: true
│   └── question_2 (document)
│
└── used_questions (collection)
    ├── session_xxx (document)
    │   ├── green: [id1, id2, id3]
    │   ├── yellow: [id1, id2]
    │   └── red: [id1, id2, id3, id4]
    └── session_yyy (document)
```

---

## Part 3: Security Rules

### Step 1: Set Up Firestore Security Rules

1. Go to **Firestore Database**
2. Click **"Rules"** tab
3. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Allow read access to all questions
    match /green_questions/{question} {
      allow read: if true;
      allow write: if request.auth != null; // Only authenticated users can write
    }
    
    match /yellow_questions/{question} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /red_questions/{question} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Allow read/write for used questions
    match /used_questions/{session} {
      allow read, write: if true;
    }
  }
}
```

**For development/testing (less secure):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // WARNING: Only for testing!
    }
  }
}
```

4. Click **"Publish"**

---

### Step 2: Set Up Storage Security Rules

1. Go to **Storage**
2. Click **"Rules"** tab
3. Replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /question-images/{imageId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

4. Click **"Publish"**

---

## Part 4: Import Questions Using Firebase Console

### Method 1: Manual Entry (Small Number of Questions)

1. Go to **Firestore Database**
2. Click **"Start collection"**
3. Collection ID: `green_questions`
4. Click **"Next"**
5. Document ID: Click **"Auto-ID"**
6. Add fields:
   - Field: `question`, Type: `string`, Value: "What is shown?"
   - Field: `imageUrl`, Type: `string`, Value: "https://..."
   - Field: `answer`, Type: `string`, Value: "The answer"
   - Field: `isActive`, Type: `boolean`, Value: `true`
7. Click **"Save"**
8. Repeat for more questions

---

### Method 2: Import JSON (Recommended for Bulk Import)

Firebase doesn't have direct JSON import in the console, so we'll use a script.

**Option A: Using Firebase Admin SDK (Node.js)**

See the import script I'll create below!

---

## Part 5: Upload Images to Firebase Storage

### Using Firebase Console:

1. Go to **Storage**
2. Click **"Upload file"**
3. Select your image
4. After upload, click the image
5. Copy the **download URL**
6. Use this URL in your question's `imageUrl` field

### Folder Structure:
```
storage/
└── question-images/
    ├── green-q1.jpg
    ├── green-q2.jpg
    ├── yellow-q1.jpg
    └── red-q1.jpg
```

---

## Part 6: Firebase Configuration Summary

**What you need to save:**

1. ✅ Firebase Config (from Step 3 of Part 1)
2. ✅ Firestore Database created
3. ✅ Storage bucket created
4. ✅ Security rules set up
5. ✅ Collections created (green_questions, yellow_questions, red_questions)

---

## Next Steps

Now I'll create:
1. ✅ **Firebase-integrated HTML game file**
2. ✅ **Import script to upload JSON to Firebase**
3. ✅ **Image upload tool**
4. ✅ **Complete working example**

All files coming next! 🚀
