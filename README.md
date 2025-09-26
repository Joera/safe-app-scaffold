# Safe App Scaffold

A modern scaffold for building Safe Apps with Vite + TypeScript + Web Components.

## Features

- ⚡ **Vite** - Lightning fast build tool
- 🔷 **TypeScript** - Type safety with path aliases
- 🧩 **Web Components** - Native, framework-agnostic components
- 🛡️ **Safe Integration** - Built-in Safe Apps SDK support
- 🎨 **Component Architecture** - Clean, reusable component system
- 🔧 **Development Tools** - Hot reload, error handling, notifications

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/          # Web Components
│   ├── base-component.ts    # Abstract base class
│   └── my-safe-app.ts       # Main app component
├── lib/                 # Core logic
│   └── safe-integration.ts  # Safe SDK wrapper
├── types/               # TypeScript definitions
│   └── index.ts
├── utils/               # Utility functions
│   └── index.ts
├── assets/              # Static assets
│   └── favicon.svg
├── main.ts              # Entry point
└── vite-env.d.ts       # Environment types
```

## Development

### Adding Components

Create new components extending `BaseComponent`:

```typescript
import { BaseComponent } from './base-component';

export class MyComponent extends BaseComponent {
  protected render() {
    if (!this.shadowRoot) return;
    
    this.shadowRoot.innerHTML = `
      <style>${this.getBaseStyles()}</style>
      <div>Your component content</div>
    `;
  }
}

customElements.define('my-component', MyComponent);
```

### Safe Integration

The `SafeIntegration` class handles all Safe-related functionality:

```typescript
import { SafeIntegration } from '@/lib/safe-integration';

const safeIntegration = new SafeIntegration();
const safeInfo = await safeIntegration.initialize();
```

### Notifications

Use the built-in notification system:

```typescript
import { NotificationManager } from '@/utils';

NotificationManager.show('Success!', 'success');
NotificationManager.show('Error occurred', 'error');
NotificationManager.show('Info message', 'info');
```

## Deployment

1. Build: `npm run build`
2. Upload `dist/` folder to your hosting
3. Ensure CORS headers are configured:
   - `Access-Control-Allow-Origin: *`
   - `X-Frame-Options: ALLOWALL`
4. Add to Safe: `https://your-domain.com`

## License

MIT License