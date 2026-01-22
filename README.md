# Timesheet Application

A modern Angular 17 timesheet management application built with Tailwind CSS.

## ✨ Features

- **Dashboard** - Overview of timesheet statistics
- **Timesheet Management** - Add, edit, and manage timesheet entries
- **Project Tracking** - Track time across multiple projects
- **Status Management** - Approval workflow for submitted entries
- **Responsive Design** - Mobile-friendly interface with Tailwind CSS

## 🛠 Tech Stack

- **Angular 17** - Standalone components
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **TypeScript 5.2** - Type-safe development
- **Node v18.20.4** - Runtime
- **npm 10.7.0** - Package manager

## 📋 Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   ├── services/            # Business logic services
│   └── app.component.ts     # Root component
├── main.ts                  # Application bootstrap
├── styles.css              # Global styles with Tailwind
├── polyfills.ts            # Zone.js polyfill
└── index.html              # Main HTML file
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18.20.4 or higher
- npm 10.7.0 or higher

### Installation

```bash
# Install dependencies
npm install
```

### Development Server

```bash
# Start the development server
npm start

# The application will be available at http://localhost:4200
```

### Build for Production

```bash
# Create production build
npm run build

# Output will be in dist/timesheet/
```

## 📁 Key Files

- [src/app/app.component.ts](src/app/app.component.ts) - Root component with main UI
- [src/app/services/timesheet.service.ts](src/app/services/timesheet.service.ts) - Service for timesheet data management
- [tailwind.config.js](tailwind.config.js) - Tailwind CSS configuration
- [angular.json](angular.json) - Angular CLI configuration

## 🎨 Customization

### Update Tailwind Theme
Edit `tailwind.config.js` to customize colors, fonts, and other theme settings.

### Add New Components
Components are created in `src/app/components/` following Angular 17 standalone pattern:

```bash
ng generate component components/my-component
```

### Add New Services
Services are created in `src/app/services/`:

```bash
ng generate service services/my-service
```

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm run watch` | Watch mode for development |
| `npm test` | Run unit tests |

## 🔧 Configuration Files

- **tsconfig.json** - TypeScript compiler options
- **angular.json** - Angular CLI configuration
- **tailwind.config.js** - Tailwind CSS configuration
- **postcss.config.js** - PostCSS configuration
- **.vscode/settings.json** - VS Code workspace settings

## 📝 Notes

- This project uses Angular 17 standalone components (no NgModules required)
- Tailwind CSS is configured for all HTML and TypeScript template files
- The application is fully typed with TypeScript strict mode enabled
