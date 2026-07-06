# Urban Grouse - Live Petrol Station Status

Developed by Sreeharsha Muttamatam

## Project Overview

Urban Grouse shows drivers which fuel station utilities — toilets, car wash, air, ATM, coffee — are actually working right now. Save time. Save fuel.

## Tech Stack

- **Framework**: TanStack Start (React 19)
- **Routing**: TanStack Router
- **State Management**: TanStack Query
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Components**: Radix UI + shadcn/ui patterns
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts

## Development Commands

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview

# Lint code
bun run lint

# Format code
bun run format
```

## Project Structure

```
src/
├── components/
│   ├── site/         # Site-specific components (Nav, Footer, Logo, PageShell)
│   └── ui/           # Reusable UI components (Radix-based)
├── hooks/            # Custom React hooks
├── lib/              # Utility functions and shared logic
├── routes/           # TanStack Router routes (file-based)
├── router.tsx        # Router configuration
├── server.ts         # SSR entry point with error handling
├── start.ts          # TanStack Start configuration
├── styles.css        # Global styles
└── routeTree.gen.ts  # Auto-generated route tree
```

## Key Features

- Real-time forecourt status tracking
- Interactive maps with station filtering
- Driver and forecourt management dashboards
- Responsive design for all devices
- Server-side rendering with TanStack Start
- Type-safe routing with TanStack Router
- Error boundaries and graceful error handling

## Deployment

The application is configured for deployment on Cloudflare Workers via Nitro (configured in vite.config.ts).

## Author

**Sreeharsha Muttamatam**
