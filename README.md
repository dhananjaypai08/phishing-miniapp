# URL Safety Checker - Farcaster Mini App

A Farcaster mini-app for checking URL safety using ChainPatrol API.

## Setup

### Prerequisites

- Node.js 22.11.0 or higher
- npm, pnpm, or yarn
- Farcaster account with Developer Mode enabled

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install localtunnel for development tunneling:
```bash
npm install -D localtunnel
```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Tunnel Setup

To test the app in Farcaster, create a tunnel to expose your local server:

```bash
npm run tunnel
```

Or run both dev server and tunnel together:
```bash
npm run dev:tunnel
```

When accessing the tunnel URL in your browser, you will be prompted for a password. The password can be found at:

https://loca.lt/mytunnelpassword

### Testing in Farcaster

1. Enable Developer Mode in Farcaster:
   - Log in to Farcaster
   - Navigate to [Developer Tools](https://farcaster.xyz/~/settings/developer-tools)
   - Enable "Developer Mode"

2. Test your mini-app using the Farcaster developer preview:
   - Replace the tunnel URL in this preview link: https://farcaster.xyz/~/developers/mini-apps/preview?url=https%3A%2F%2Ffifty-humans-dream.loca.lt
   - Use your actual tunnel URL (e.g., `https://your-tunnel-name.loca.lt`)

## Building for Production

Build the app:
```bash
npm run build
```

The built files will be in the `dist` directory.

