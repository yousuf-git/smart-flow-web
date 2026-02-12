# SmartFlow - Smart Water Filter Plant Management System

A comprehensive Progressive Web App (PWA) for managing and using public smart water filter plants. Built with Next.js 15, TypeScript, and Tailwind CSS.

## 🌊 Overview

SmartFlow is a modern water filtration plant management system that enables users to purchase clean water using QR codes. The application supports three user roles with tailored experiences:

- **Users**: Mobile-first experience for scanning QR codes, purchasing water, managing wallet
- **Managers**: Plant management, tap configuration, QR code generation
- **Admins**: Full system oversight, analytics, user management

## ✨ Features

### For Users (Mobile-First)
- 📱 Scan QR codes to purchase water
- 💰 Digital wallet with top-up functionality
- 📍 Find nearby water plants
- 📊 Transaction history and receipts
- 🔔 Real-time transaction progress

### For Managers
- 🏭 Plant and tap management
- 📲 QR code generation for taps
- 📈 Plant performance analytics
- 🔧 Maintenance mode control

### For Admins
- 📊 Comprehensive dashboard with analytics
- 👥 User management (CRUD operations)
- 🏭 Full plant oversight
- 📈 Revenue and usage reports
- ⚙️ System settings

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: Custom components inspired by [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **QR Scanning**: [html5-qrcode](https://github.com/mebjas/html5-qrcode)
- **QR Generation**: [qrcode.react](https://github.com/zpao/qrcode.react)
- **PWA**: [next-pwa](https://github.com/shadowwalker/next-pwa)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   ├── manager/           # Manager dashboard pages
│   ├── user/              # User mobile pages
│   ├── login/             # Authentication
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/                # Base UI components (button, card, etc.)
│   ├── shared/            # Shared components (logo, loading, etc.)
│   ├── layouts/           # Layout components (mobile, dashboard)
│   └── features/          # Feature components (charts, cards, etc.)
├── stores/                # Zustand state stores
│   ├── auth.store.ts      # Authentication state
│   ├── plant.store.ts     # Plant management state
│   └── transaction.store.ts # Transaction state
├── data/                  # Mock data layer
│   ├── users.data.ts      # User mock data
│   ├── plants.data.ts     # Plant mock data
│   └── transactions.data.ts # Transaction mock data
├── types/                 # TypeScript type definitions
├── lib/                   # Utility functions
└── config/               # App configuration
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/smart-flow-web.git
cd smart-flow-web
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Demo Accounts

| Role    | Email              | Password |
|---------|-------------------|----------|
| Admin   | admin@smartflow.pk | admin123 |
| Manager | manager@smartflow.pk | manager123 |
| User    | user@smartflow.pk  | user123  |

## 📱 PWA Features

SmartFlow is a full Progressive Web App with:

- ✅ Installable on mobile and desktop
- ✅ Offline support (coming soon)
- ✅ App shortcuts for quick actions
- ✅ Full-screen mode
- ✅ Push notifications (ready)

### Install on Mobile

1. Open the app in Chrome/Safari
2. Tap "Add to Home Screen" or use the browser menu
3. The app icon will appear on your home screen

## 🎨 Design System

### Color Palette

The app uses a custom color palette with CSS variables:

- **Primary**: Sky blue (`#0ea5e9`)
- **Secondary**: Slate gray
- **Accent**: Gradient from sky to blue
- **Success**: Green
- **Warning**: Orange
- **Error**: Red

### Components

All UI components are custom-built following the shadcn/ui pattern:
- Fully accessible
- Dark mode ready
- Highly customizable via Tailwind classes

## 📊 Data Layer

The app uses a mock data layer designed for easy API integration:

```typescript
// Example: Replace mock data with API call
// Before (mock)
const plants = usePlantStore().plants;

// After (API)
const { data: plants } = useSWR('/api/plants', fetcher);
```

## 🔄 State Management

Zustand stores handle:

1. **Auth Store**: User authentication, wallet balance, session
2. **Plant Store**: CRUD operations for plants and taps
3. **Transaction Store**: Transaction lifecycle management

All stores use localStorage persistence for demo purposes.

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

### Adding New Features

1. **New Page**: Add to `src/app/[role]/[page]/page.tsx`
2. **New Component**: Add to `src/components/[category]/`
3. **New Store**: Add to `src/stores/[name].store.ts`
4. **New Type**: Add to `src/types/[name].ts`

## 🔮 Future Enhancements

- [ ] Real API integration
- [ ] Offline transaction queuing
- [ ] Push notifications
- [ ] GPS-based plant discovery
- [ ] Payment gateway integration
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Real-time tap status (WebSocket)

## 📄 License

This project is licensed under the MIT License.

---

Built with 💙 by the SmartFlow Team
