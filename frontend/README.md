# Frontend Structure

## Pages

### 1. Login Page (`index.html`)
- Entry point for the application
- Simple sign-in form with username and password
- No actual authentication - accepts any credentials
- Redirects to `dashboard.html` after submission
- Stores login state in `sessionStorage`

### 2. Dashboard (`dashboard.html`)
- Main application page with all features
- Protected by session check - redirects to login if not authenticated
- Displays username in header with logout button
- Contains:
  - Text-to-Voice functionality
  - Voice-to-Text functionality
  - Interaction History

## Files

- `index.html` - Login page
- `dashboard.html` - Main application dashboard
- `login.css` - Styles for login page
- `login.js` - Login form handling and authentication logic
- `style.css` - Styles for dashboard
- `script.js` - Dashboard functionality (compiled from `script.ts`)
- `script.ts` - TypeScript source for dashboard features

## Session Management

The application uses `sessionStorage` to maintain login state:
- `isLoggedIn`: Boolean flag to track authentication
- `username`: Stores the entered username

### How it works:
1. User enters credentials on login page
2. Login form stores data in `sessionStorage`
3. Redirects to `dashboard.html`
4. Dashboard checks for `isLoggedIn` in `sessionStorage`
5. If not found, redirects back to login page
6. Logout button clears `sessionStorage` and redirects to login

## Features

### Login Page
- Modern gradient design matching the app theme
- Responsive layout for mobile and desktop
- Form validation
- Loading state during sign-in
- Smooth animations

### Dashboard
- User welcome message with username
- Logout functionality
- All original NetraSetu features:
  - Text-to-Voice conversion
  - Voice-to-Text recognition
  - Interaction history with backend API

