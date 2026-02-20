# Gamblers Luck (EN)

A lightweight website for weekly drawings in your game alliance.

## Pages
- **Public:** `index.html` — shows the latest or a chosen week (`?week=YYYY-Www`)
- **Admin:** `admin.html` — enter up to 100 names and spin the wheel

## Storage
- **Default:** `localStorage` (admin device only)
- **Optional:** Firebase Firestore (shareable public results). Set `USE_FIREBASE=true` in `firebase-config.js` and paste your config.

### Firestore Security Rules (example)
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /gamblersLuck/{weekId} {
      allow read: if true;                // public read
      allow create, update: if request.auth != null;  // only admin writes
    }
    match /gamblersLuckMeta/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## GitHub Pages deploy
1. New repo → upload files → commit
2. Settings → **Pages** → Source: `Deploy from a branch` → Branch: `main` / `root`
3. Public URL: `https://<user>.github.io/<repo>/`

**Admin:** `https://<user>.github.io/<repo>/admin.html`

## Customize
- Replace `assets/train-bg.jpg` with your own background
- Change the admin password in `firebase-config.js` and (optionally) add your Firebase config
