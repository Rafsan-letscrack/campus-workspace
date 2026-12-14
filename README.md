# Campus Workspace (MP5 + MP6)

**Course:** Software Development I (CSE-2340)
**Institution:** International Islamic University Chittagong (IIUC)
**Live URL:** https://campus-workspace-sigma.vercel.app
Campus Workspace is a React Single Page Application (SPA) backed by Firebase Authentication and Cloud Firestore, allowing institutional users with .ac.bd email addresses (such as student@iiuc.ac.bd) to sign in, verify their email, and manage private personal notes.

## Features
- **Public & Protected Routing:** `/` (Landing), `/login`, `/register`, `/dashboard` (Protected), `/notes` (Protected), and `*` (Not Found fallback).
- **Reusable UI & Layout:** Shared navigation bar with active-page state, current user email display, sign-out control, responsive mobile/desktop layout, and ShadCN-style UI primitives (`Button`, `Card`, `Input`, `Label`, `Alert`).
- **Institutional Authentication:** Enforces `.ac.bd` domains (including subdomains), sends email verification (`sendEmailVerification`), blocks unverified or non-institutional users from protected routes, and maintains sessions across browser refreshes via `onAuthStateChanged`.
- **Cloud Firestore Notes CRUD:** Uses a single `notes` collection storing `title`, `content`, `userId`, and `createdAt`, with full create, read, update, and delete operations scoped to the authenticated user's UID.

## Setup & Installation
1. Clone or extract the project and install dependencies:
   npm install
2. Copy `.env.example` to `.env` and fill in your Firebase Web SDK values:
   cp .env.example .env
   (Never commit `.env` or include `node_modules` in GitHub or your submission ZIP.)
3. Run the development server:
   npm run dev

## Firebase & Firestore Setup
1. Create a project in the Firebase Console and register a Web App.
2. Enable Authentication -> Sign-in method -> Email/Password (and Google if desired).
3. Create a Cloud Firestore database and publish the rules from `firestore.rules`.

## Deployment
1. Build the production bundle:
   npm run build
2. Deploy to Vercel (or another static host with SPA fallback configured via `vercel.json`) and test registration, email verification, login, page refresh, note CRUD, and sign-out on the live URL.
