# SafeSphere – AI Travel Guardian

## Overview
SafeSphere is a tourist safety application designed to improve travel security through safety monitoring, emergency assistance, interactive maps, and intelligent travel guidance.

## Key Features
- **Safety Dashboard:** Provides an overview of tourist safety information.
- **Interactive Safety Map:** Displays safety zones and important locations.
- **AI Travel Assistant:** Offers travel guidance and safety recommendations.
- **Emergency SOS:** Provides an interface for emergency assistance.
- **Incident Monitoring:** Supports safety alerts and incident reporting.
- **Community Reporting:** Allows users to share safety-related information.
- **Digital Tourist ID:** Provides a centralized tourist identity interface.

## System Architecture
The application follows a component-based frontend architecture.

1. **Presentation Layer:** React and TypeScript handle the user interface.
2. **Routing Layer:** TanStack Router manages navigation between application pages.
3. **Component Layer:** Radix UI and Tailwind CSS provide reusable and responsive UI components.
4. **Visualization Layer:** Recharts supports graphical representation of information.
5. **Build Layer:** Vite manages development, bundling, and production builds.

## Project Structure

```text
Tourist_Partner/
│
├── .lovable/             # Lovable configuration
├── src/                  # Application source code
├── public/               # Static assets
│
├── package.json          # Dependencies and scripts
├── bun.lock              # Dependency lockfile
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
├── components.json       # UI component configuration
├── eslint.config.js      # Code quality configuration
├── wrangler.jsonc        # Cloudflare configuration
└── README.md             # Project documentation
```

## Tech Stack

- **Frontend:** React 19, TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** TanStack Router
- **UI Components:** Radix UI
- **Charts:** Recharts
- **Icons:** Lucide React

## Development Workflow

1. Application development using Lovable.
2. Source code management using Git and GitHub.
3. Local development using Vite.
4. UI rendering and component management using React.
5. Production build using Vite.

## Installation & Execution

**Clone the repository**

```bash
git clone https://github.com/ManishKumaar666dev/Tourist_Partner.git
cd Tourist_Partner
```

**Install dependencies**

```bash
npm install
```

**Start development server**

```bash
npm run dev
```

**Build for production**

```bash
npm run build
```

## Future Enhancements

- Real-time GPS-based safety monitoring.
- AI-powered travel risk prediction.
- Live emergency notification integration.
- Secure tourist identity management.
- Real-time incident detection and reporting.
