# React Redux Demo

A small React + TypeScript project that demonstrates authentication state management with Redux Toolkit and React Redux.

The app shows a login screen when the user is not authenticated. After logging in, it displays a dashboard and profile view using user data stored in the Redux store.

## Tech Stack

- React 19
- TypeScript
- Vite
- Redux Toolkit
- React Redux
- ESLint

## Features

- Global Redux store configured with `configureStore`
- Auth slice created with Redux Toolkit `createSlice`
- Login and logout actions
- Typed Redux state with `RootState`
- Conditional rendering based on authentication status
- Components reading from and dispatching to the Redux store

## Demo Credentials

Use these credentials to log in:

```text
Username: admin
Password: 1234
```

## Project Structure

```text
src/
  app/
    store.ts              Redux store setup
  components/
    Dashboard.tsx         Authenticated dashboard view
    Login.tsx             Login form and login dispatch
    Navbar.tsx            Auth status and logout control
    Profile.tsx           Current user profile details
  features/
    auth/
      authSlice.ts        Auth reducer and actions
      types.ts            Auth-related TypeScript types
  App.tsx                 Main app layout and auth-based rendering
  main.tsx                React entry point and Redux Provider
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## How Redux Is Used

The Redux store is created in `src/app/store.ts` and registers the `auth` reducer.

The auth state contains:

```ts
{
  isAuthenticated: boolean;
  user: {
    username: string;
  } | null;
}
```

The `login` action stores the current user and marks the session as authenticated. The `logout` action clears the user and returns the app to the login screen.
