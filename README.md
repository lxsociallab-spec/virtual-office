# Virtual Office Dashboard

A modern React-based virtual office dashboard with team management, OKR tracking, and real-time communication.

## Project Structure

```
virtual-office/
├── src/
│   ├── components/
│   │   ├── tabs/                 # Tab content components
│   │   ├── dashboard/            # Dashboard-specific components
│   │   ├── okr/                  # OKR components
│   │   ├── chat/                 # Chat components
│   │   ├── sidebar/              # Sidebar components
│   │   ├── Header.jsx
│   │   ├── MainContent.jsx
│   │   └── Sidebar.jsx
│   ├── styles/
│   │   ├── components/           # Component-specific styles
│   │   ├── index.css             # Global styles
│   │   └── layout.css            # Layout styles
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── index.html                    # HTML entry point
├── vite.config.js               # Vite configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## Features

- **Dashboard Tab**: Key metrics and analytics visualization
- **OKR Tab**: Objectives and Key Results tracking
- **Chat Tab**: Team communication
- **Team Status Sidebar**: Real-time team member status
- **Responsive Design**: Mobile-friendly interface

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd virtual-office

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Technologies

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Recharts**: Chart library
- **CSS**: Styling with CSS variables

## Configuration

### Vite Config

Edit `vite.config.js` to customize build settings, dev server port, or build output.

### CSS Variables

All colors and spacing are defined as CSS variables in `src/styles/index.css` for easy theming.

## Development Guidelines

- Keep components small and focused
- Use CSS modules or scoped styles for component-specific styling
- Store component styles in `src/styles/components/`
- Update styles in tandem with component changes

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT
