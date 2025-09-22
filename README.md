# Wazzan – Multi‑page Next.js (Coca‑Cola demo)

## Scripts
- `npm run dev` – local dev
- `npm run build` – production build
- `npm run export` – static export to `out/` (for Firebase Hosting)

## Pages
- `/` – Hero
- `/login` – Login (users: admin/worker/engineer/cola, pass: 1234)
- `/dashboard` – Live map 2D/3D, KPIs, emergency
- `/operations` – Operations notes
- `/safety` – Camera placeholder + alerts
- `/analytics` – Charts placeholder
- `/warehouses` – 5 warehouses map
- `/settings` – notes for Firebase

## Deploy to Firebase Hosting
1. Install tools
   ```bash
   npm install
   npm run export
   npm i -g firebase-tools
   firebase login
   ```
2. Init (first time only)
   ```bash
   firebase init hosting
   # Use existing project or create new
   # Public directory: out
   # Single-page app: N
   ```
3. Deploy
   ```bash
   firebase deploy
   ```

## Optional: Firebase Realtime Database
- Copy `lib/firebaseConfig.sample.js` to `lib/firebaseConfig.js` and fill credentials.
- Use helpers in `lib/firebase.js` (e.g., `subscribeWeight('sensor/weight', setWeight)`).
