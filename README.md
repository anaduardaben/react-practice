# react-practice

React + TypeScript practice components. Each one explores a specific pattern.

## Components

**DebounceThrottle** — debounce and throttle written from scratch, wired into a component with a search input (debounced 300ms) and a scroll handler (throttled 100ms). Uses `useRef` to keep the debounced function stable across renders.

**Modal** — accessible modal with focus trap (Tab/Shift+Tab cycles within), Escape to close, and focus restoration on dismiss. Built with `useRef` and `useEffect`, no UI library.

**LoginForm** — controlled form with validation and React Testing Library tests.

**AlertFilter** — filterable list sorted by severity, with tests covering filtering and dismiss interactions.

## Stack

React 18, TypeScript, Vite, Vitest, React Testing Library

## Running

```bash
npm install
npm run dev   # dev server
npm test      # run tests
```
