# Project: Task Manager App

## What This Is
A web-based task management app for personal productivity.
Stack: React, TypeScript, CSS Modules.
Build tool: Vite.

## Project Structure
- `src/` - React components and application code
  - `components/` - Reusable React components
  - `hooks/` - Custom React hooks
  - `pages/` - Page-level components
  - `types/` - TypeScript type definitions
  - `utils/` - Utility functions
  - `styles/` - CSS modules and global styles
- `public/` - Static assets
- `index.html` - Entry point
- `tsconfig.json` - TypeScript configuration
- `vite.config.ts` - Vite configuration
- `data/` - JSON files for local storage backup

## Commands
- `npm install` - Install dependencies
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Type check with TypeScript
- `npm run lint` - Run linter (if configured)

## Coding Standards
- Use camelCase for all variables, functions, and component props
- Use PascalCase for React component names
- CSS classes use kebab-case (e.g., task-item, priority-high)
- Every function/component must have JSDoc or TypeScript inline documentation
- Prefer TypeScript types over `any` - be specific with typing
- Use functional components with hooks, not class components
- No `console.log` in production code - use a debug flag or proper logging
- Mobile-first CSS - base styles for mobile, media queries for desktop
- One component per file (unless sub-components are truly internal)

## Behaviour Rules
- Never use `alert()` or `confirm()` - use custom modal components
- All state management should use React hooks (useState, useContext, or external store)
- Error states must be shown to the user with appropriate UI feedback, never silently swallowed
- Handle loading states gracefully with spinners or skeleton screens
- Use semantic HTML elements for accessibility
- Avoid inline styles - use CSS modules or Tailwind classes

## Git Convention
- Commit messages: "[type]: description" - e.g., "feat: add priority labels"
- Never commit directly to main - always use feature branches
- Types: feat, fix, refactor, style, docs, chore, test