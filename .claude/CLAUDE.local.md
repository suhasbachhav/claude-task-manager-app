# Local Development Instructions

## Machine-Specific Setup
- Node version: v18+ recommended (check with `node --version`)
- Package manager: npm (ensure npm v9+)
- This is a local development environment - no production deployments from this machine

## Development Workflow
- Always create a feature branch before making changes: `git checkout -b feature/description`
- Use the dev server for real-time testing: `npm run dev`
- Run type checking before committing: `npm run type-check`
- Keep the dev server running in a separate terminal while editing

## Testing & Preview
- Use `npm run build` to verify production build succeeds before pushing
- Test responsive design at viewport widths: 375px (mobile), 768px (tablet), 1024px (desktop)
- Check both light and dark mode if theme support is added

## Local Environment
- Store any local configuration in `.env.local` (gitignored)
- Sample data for testing tasks can be added in `data/sample-tasks.json`
- Use localStorage for development testing; no backend database required yet

## Code Review Checklist (Before Push)
- [ ] Ran `npm run type-check` - no errors
- [ ] Ran `npm run build` - succeeds
- [ ] Tested in dev server at multiple viewports
- [ ] JSDoc comments added for new functions/components
- [ ] No console.log statements in production code
- [ ] CSS classes follow kebab-case convention
- [ ] Component follows single-responsibility principle

## Quick Commands
```bash
npm run dev          # Start dev server on http://localhost:5173
npm run type-check   # Type check without running dev server
npm run build        # Build for production
git status           # Always check before committing
```

## Personal Notes
- This project is for personal productivity tool development
- Focus on clean, maintainable code that's easy to refactor
- Prioritize UX/DX over premature optimization
