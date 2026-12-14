# AI-Assisted Development Log — Campus Workspace (MP5 & MP6)

## 1. Task Understanding
Build Campus Workspace for CSE-2340 by extending the earlier portal into a multi-route React SPA (MP5) integrated with Firebase Authentication and Cloud Firestore (MP6), enforcing .ac.bd institutional email validation, email verification, protected routes, user-scoped notes CRUD, strict Firestore security rules, and a verified live deployment.

## 2. AI Assistance Used
Used an AI coding assistant to structure the project directory, scaffold React Router pages and reusable components, wire Firebase Auth (onAuthStateChanged, sendEmailVerification, reload) and Firestore CRUD helpers, draft firestore.rules, and organize setup documentation. All generated files were reviewed, tested, and adapted for mobile Termux/Acode development.

## 3. Key Implementation Decisions
- Centralized Auth & Domain Guard (AuthContext.jsx & ProtectedRoute.jsx): Checked both isInstitutionalEmail(user.email) and user.emailVerified before granting access to /dashboard and /notes, and avoided storing tokens or passwords in localStorage.
- Single notes Collection & Ownership Rules: Stored title, content, userId, and createdAt in notes and mirrored authentication, email_verified, .ac.bd matching, and userId == request.auth.uid checks in firestore.rules.
- SPA Rewrite Config (vercel.json): Added fallback routing to index.html so direct visits and page reloads on /dashboard or /notes do not return 404 on deployment.

## 4. Testing Checklist
- [ ] Register with a non-.ac.bd email -> blocked in UI.
- [ ] Register with a valid @iiuc.ac.bd email -> verification email sent; unverified login blocked from /dashboard and /notes.
- [ ] Click email verification link, sign in, and refresh browser (F5) -> session and notes persist.
- [ ] Create, edit, and delete notes in /notes -> reflected in Dashboard summary and Firestore notes collection under userId.
- [ ] Sign out -> redirected to /login and /dashboard / /notes remain inaccessible.
- [ ] Tested end-to-end on the deployed live URL.

## 5. Error Investigated & Fixed
- Issue: After clicking the verification link in email, an already-signed-in session in the app still showed emailVerified === false until re-authenticating.
- Root Cause: Firebase client User objects cache token/profile claims in memory unless reloaded from the auth server.
- Fix: Added refreshVerificationStatus() using Firebase reload(auth.currentUser) and synced the updated user object into AuthContext state.

## 6. Personal Reflection
Developing on a mobile phone using Termux and Acode reinforced keeping the codebase modular, lightweight, and well-tested. Reviewing every auth guard and Firestore rule carefully helped me understand why client-side UI checks alone are never enough without matching server-enforced Firestore Security Rules.
