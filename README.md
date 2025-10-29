# Realtime Message Board (Jekyll + Firebase)

**Repo name:** `anandravichandran14.github.io`

This is a ready-to-deploy static site (Jekyll-ready) that connects to **Firebase Realtime Database** to allow public, real-time messages.

## What you need to do
1. Create a Firebase project at https://console.firebase.google.com
2. In your Firebase project, enable **Realtime Database** and create a database.
3. Set Realtime Database rules (for testing you can use the example below). **Be careful** — open rules allow anyone to write/read.

### Example rules (for testing only)
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

4. Copy your Firebase web config snippet and paste it into `assets/js/firebase-config.js` replacing the placeholder object.

Example config (the file already contains a placeholder):
```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

5. (Optional) Update the database URL in the config to match your Realtime Database URL.

6. Push this repository to GitHub as a repository **named exactly** `anandravichandran14.github.io`.
7. Visit `https://anandravichandran14.github.io` after GitHub Pages finishes deployment.

## Files of interest
- `index.html` — main page
- `assets/js/firebase-config.js` — place your Firebase config here
- `assets/js/main.js` — client-side logic (posting + realtime listeners)
- `assets/css/style.css` — modern card-based styling

## Security note
- Client-side Firebase keys are not secret, but **do not** expose admin credentials.
- For production, consider adding server-side rules, authentication, and write-rate limits.
