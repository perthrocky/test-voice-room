# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a LiveKit Voice Agent starter template built with Next.js 15, React 19, and TypeScript. It provides a voice interface for LiveKit Agents using Agents UI components, supporting voice interaction, transcriptions, and virtual avatars.

## Package Manager

**IMPORTANT**: This project uses `pnpm` as the package manager. Always use `pnpm` commands, never `npm` or `yarn`.

## Development Commands

```bash
# Install dependencies
pnpm install

# Start development server (with Turbopack)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint

# Format code
pnpm format

# Check formatting (CI)
pnpm format:check

# Install/update Agents UI components (shadcn)
pnpm shadcn:install
```

## Environment Setup

The app requires a `.env.local` file with LiveKit credentials (see `.env.example`):

- `LIVEKIT_API_KEY` - LiveKit API key
- `LIVEKIT_API_SECRET` - LiveKit API secret
- `LIVEKIT_URL` - LiveKit server URL (e.g., `wss://<project>.livekit.cloud`)
- `AGENT_NAME` - Optional agent name for explicit dispatch (leave blank for automatic)

## Architecture

### Component Organization

```
components/
├── agents-ui/      - LiveKit Agents UI components (installed via shadcn)
├── ai-elements/    - AI-specific UI elements (e.g., shimmer effects)
├── app/            - Application business logic and views
└── ui/             - Primitive shadcn/ui components
```

**Key principle**: Business logic lives in `components/app/`. These components orchestrate the Agents UI and primitive UI components to build the application.

### Core Application Flow

1. **App Entry** (`components/app/app.tsx`):
   - Creates a `TokenSource` pointing to `/api/connection-details`
   - Initializes LiveKit session via `useSession` hook
   - Wraps the app in `AgentSessionProvider` to provide session context

2. **Session Management**:
   - Token generation happens in `app/api/connection-details/route.ts`
   - Generates unique room names and participant identities
   - Supports agent dispatch via `agentName` configuration

3. **View Management** (`components/app/view-controller.tsx`):
   - Manages transitions between welcome view and session view
   - Switches based on LiveKit session state

4. **Session View** (`components/app/session-view.tsx`):
   - Renders chat transcript, media tiles, and control bar
   - Controls visibility based on `appConfig` (chat input, video, screen share)

5. **Tile Layout** (`components/app/tile-layout.tsx`):
   - Manages layout of media tiles (agent video/avatar, user video)
   - Handles different states and audio visualizer display

### Configuration

The app is configured via `app-config.ts` which exports:

- `AppConfig` interface - TypeScript type for configuration
- `APP_CONFIG_DEFAULTS` - Default configuration values

Configuration controls:

- Branding (logo, company name, colors, button text)
- Feature flags (chat input, video input, screen share, pre-connect buffer)
- Audio visualizer settings (type, colors, dimensions)
- Agent dispatch settings

### Agents UI Components

Agents UI components are installed via shadcn into `components/agents-ui/`. They function like local components and can be customized:

```bash
# Install specific components
pnpm dlx shadcn@latest add @agents-ui/{component-name}
```

These components require access to the LiveKit session context provided by `AgentSessionProvider`.

### Path Aliases

The project uses `@/*` as an alias pointing to the project root (configured in `tsconfig.json`).

Examples:

- `@/components/app/app.tsx`
- `@/app-config`
- `@/lib/utils`

### Styling

- Uses Tailwind CSS v4
- Theme system via `next-themes` (light/dark mode)
- Custom CSS variables defined in `app/globals.css`
- Accent colors configured per theme in `app-config.ts`

### Audio Visualizers

The app supports multiple visualizer types configured in `app-config.ts`:

- `bar` - Vertical bars (default)
- `grid` - Dot grid pattern
- `radial` - Circular bars
- `wave` - Oscilloscope-style wave
- `aura` - Shader-based aura effect

Each type has specific configuration options (e.g., `audioVisualizerBarCount`, `audioVisualizerGridRowCount`).

## Important Patterns

### Session Context Access

Components need session data should use LiveKit hooks:

- `useSessionContext()` - Access the session object
- `useSessionMessages()` - Access transcript messages
- `useAgentState()` - Access agent state (Agents UI)

### Agent Dispatch

The app supports two dispatch modes (configured via `AGENT_NAME` env var):

1. **Automatic dispatch** (default): Leave `AGENT_NAME` blank, LiveKit routes to available agent
2. **Explicit dispatch**: Set `AGENT_NAME` to target a specific agent

The agent name flows from env → `app-config.ts` → session configuration → token generation.

### Component Customization

To modify Agents UI components:

1. Edit files directly in `components/agents-ui/`
2. Override styles by passing Tailwind classes as props
3. Components extend standard HTML attributes (e.g., `HTMLAttributes<HTMLDivElement>`)

**Note**: Running `pnpm shadcn:install` will prompt before overwriting modified components.
