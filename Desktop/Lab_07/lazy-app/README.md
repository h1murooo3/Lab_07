# Lab 07: Code Splitting with Suspense

This project demonstrates code splitting using React's `lazy()` function and `Suspense` component, along with error handling using Error Boundaries.

## What is Code Splitting?

Code splitting is a technique that breaks apart your application into smaller chunks that can be loaded on demand (React and React Native, Fifth Edition, Ch. 8, p. 124). Instead of loading the entire application bundle upfront, code splitting allows you to load only the code that is needed at a specific time.

### Benefits:

- **Faster initial page load**: Users don't have to download the entire application before seeing the first page
- **Users only download code they need**: If a user never visits the Settings page, they never download that code
- **Better caching**: Changed code doesn't invalidate everything - only the changed chunks need to be re-downloaded

## Why use lazy()?

The `lazy()` function from React lets you define components that are loaded dynamically (Ch. 8, p. 130). It takes a function that returns a Promise from `import()` and returns a lazy component that loads the bundle when rendered.

### How it works:

1. `lazy()` takes a function that returns a Promise from `import()`
2. The Promise must resolve to a module with a default export
3. React suspends rendering while the component loads
4. Once loaded, the component renders normally

### Example:

```typescript
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Profile = lazy(() => import('./pages/Profile'));
```

## What does Suspense do?

The `Suspense` component lets you display fallback content while child components are loading (Ch. 8, p. 136). When a lazy component is being loaded, React suspends rendering and shows the fallback UI instead.

### Key points:

- Lazy components must be rendered inside `Suspense`
- The fallback prop accepts any React element (text, spinner, skeleton, etc.)
- Suspense handles the loading state automatically

### Example:

```typescript
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</Suspense>
```

## What is Error Boundary?

Error Boundaries catch JavaScript errors in their child component tree and display a fallback UI instead of crashing the entire application (Ch. 8, p. 140). Error Boundaries are class components that implement either `getDerivedStateFromError` or `componentDidCatch`.

### Key points:

- Error Boundaries must be class components (not function components)
- Use `getDerivedStateFromError` for rendering fallback UI
- Use `componentDidCatch` for logging side effects
- Error Boundaries don't catch: event handlers, async code, SSR errors

### Limitations:

- Cannot catch errors in itself
- Cannot catch errors in sibling components
- Cannot catch event handler errors (use try/catch for those)

## Project Structure

```
src/
├── components/
│   ├── ErrorBoundary.tsx      # Error Boundary component
│   ├── ErrorFallback.tsx       # Error fallback UI
│   └── LoadingSpinner.tsx      # Loading spinner component
├── pages/
│   ├── Dashboard.tsx          # Lazy loaded Dashboard page
│   ├── Settings.tsx           # Lazy loaded Settings page
│   └── Profile.tsx            # Lazy loaded Profile page
├── App.tsx                     # Main app component with routing
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## Features

### Lab 7.1: Lazy Loading Components

- ✅ React TypeScript project with Vite
- ✅ React Router setup with `createBrowserRouter`
- ✅ Navigation with Link components
- ✅ Three lazy-loaded pages: Dashboard, Settings, Profile
- ✅ Suspense component with custom LoadingSpinner fallback
- ✅ CSS spinner animation

### Lab 7.2: Error Handling with Error Boundaries

- ✅ ErrorBoundary class component with `getDerivedStateFromError`
- ✅ ErrorBoundary wraps Suspense
- ✅ User-friendly error message displayed on failure
- ✅ Retry functionality with "Try Again" button
- ✅ Reload page functionality

## Running the Project

```bash
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Testing Code Splitting

1. Open browser DevTools → Network tab
2. Navigate between pages (Home, Dashboard, Settings, Profile)
3. Observe that each lazy-loaded page creates a separate chunk file
4. Notice the LoadingSpinner appears briefly when navigating to lazy-loaded pages

## Testing Error Boundary

To test the Error Boundary, you can temporarily throw an error in one of the page components:

```typescript
// In Dashboard.tsx
function Dashboard() {
  throw new Error('Test error');
  // ... rest of component
}
```

The ErrorBoundary will catch this error and display the ErrorFallback component with retry functionality.

## References

- React and React Native, Fifth Edition by Sakhniuk & Boduch (Packt 2024)
- Chapter 8: "Code Splitting Using Lazy Components and Suspense" (pp. 123–140)

