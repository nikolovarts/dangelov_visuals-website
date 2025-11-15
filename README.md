# dangelov.visuals — Cinematographer Portfolio Website

A modern, responsive portfolio website for an independent cinematographer, featuring smooth scrolling animations, parallax effects, and a comprehensive project showcase. Built with React, TypeScript, and Vite for optimal performance and developer experience.

![Portfolio Preview](https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&h=600&fit=crop&q=80)

## 🌟 Features

### Core Functionality
- **Full-Width Hero Section** - Immersive parallax hero with animated clip-path effects and smooth scroll transitions
- **Interactive Sidebar Navigation** - Sticky sidebar with scroll progress indicator and smooth section highlighting
- **Projects Portfolio** - Comprehensive project showcase with detailed descriptions, equipment lists, and metadata
- **Services Section** - Detailed service offerings with hover effects and visual cards
- **About Section** - Professional introduction with client showcase and key pillars
- **Contact Section** - Multiple contact methods with direct links
- **Dark/Light Mode** - Seamless theme switching with persistent preferences

### Technical Features
- **Smooth Scrolling** - Powered by Lenis for buttery-smooth scroll animations
- **Parallax Effects** - Multiple parallax layers with scroll-based animations using Framer Motion
- **Responsive Design** - Fully responsive layout optimized for all device sizes
- **Performance Optimized** - Code splitting, lazy loading, and optimized assets
- **TypeScript** - Full type safety throughout the codebase
- **Modern UI Components** - Built with Radix UI primitives and custom components

## 🛠️ Tech Stack

### Core Technologies
- **React 19.2.0** - Modern React with latest features
- **TypeScript 5.9.3** - Type-safe development
- **Vite 7.2.2** - Lightning-fast build tool and dev server

### UI & Styling
- **Tailwind CSS 3.4.13** - Utility-first CSS framework
- **Framer Motion 12.23.24** - Advanced animations and gestures
- **Radix UI** - Accessible component primitives
- **React Icons** - Comprehensive icon library
- **Lucide React** - Additional icon set

### Additional Libraries
- **Lenis 1.3.15** - Smooth scrolling library
- **clsx** - Conditional class name utility
- **tailwind-merge** - Merge Tailwind classes intelligently

### Fonts
- **Inter Variable** - Primary body font
- **Space Grotesk Variable** - Display font for headings

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** 18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** 9.0.0 or higher (comes with Node.js)
- **Git** (for version control)

You can verify your installations by running:

```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
git --version
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/dangelov-visuals-website.git

# Navigate to the project directory
cd dangelov-visuals-website
```

### 2. Install Dependencies

```bash
# Install all project dependencies
npm install
```

This will install all required packages listed in `package.json`, including React, TypeScript, Vite, Tailwind CSS, Framer Motion, and all other dependencies.

### 3. Start Development Server

```bash
# Start the Vite development server
npm run dev
```

The development server will start and you can access the website at:
- **Local**: `http://localhost:5173`
- **Network**: The terminal will display the network URL for access from other devices

The development server includes:
- **Hot Module Replacement (HMR)** - Instant updates without page refresh
- **Fast Refresh** - Preserves component state during updates
- **Source Maps** - Easy debugging in browser DevTools

### 4. Build for Production

```bash
# Build the production-ready bundle
npm run build
```

This command will:
1. Type-check the TypeScript code (`tsc -b`)
2. Build optimized production assets (`vite build`)
3. Output files to the `dist/` directory

The build process includes:
- **Code Minification** - Reduced file sizes
- **Tree Shaking** - Removes unused code
- **Asset Optimization** - Optimized images and fonts
- **Source Maps** - For production debugging (optional)

### 5. Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

This serves the `dist/` folder locally so you can test the production build before deploying.

## 📁 Project Structure

```
dangelov-visuals-website/
├── public/                 # Static assets (favicon, etc.)
│   └── vite.svg
├── src/
│   ├── assets/            # Images and static assets
│   │   └── react.svg
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components
│   │   │   ├── portfolio-gallery.tsx
│   │   │   ├── button.tsx
│   │   │   └── ...
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Hero.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── TopNav.tsx
│   ├── data/              # Data files
│   │   └── projects.ts     # Project data and types
│   ├── img/               # Image assets
│   │   └── IMG_4504.jpeg
│   ├── lib/               # Utility functions
│   │   └── utils.ts       # Helper functions (cn, etc.)
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # Application entry point
│   ├── index.css          # Global styles and Tailwind imports
│   └── vite-env.d.ts      # Vite type definitions
├── dist/                  # Production build output (generated)
├── node_modules/          # Dependencies (generated)
├── .gitignore            # Git ignore rules
├── eslint.config.js      # ESLint configuration
├── index.html            # HTML entry point
├── package.json          # Project dependencies and scripts
├── package-lock.json     # Locked dependency versions
├── postcss.config.js     # PostCSS configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
├── tsconfig.app.json     # TypeScript config for app code
├── tsconfig.node.json    # TypeScript config for Node.js tools
└── vite.config.ts        # Vite configuration
```

## ⚙️ Configuration

### Tailwind CSS

The project uses Tailwind CSS with custom configuration. Key customizations include:

- **Custom Colors**: `blush`, `dusk`, `mist`, `ink` color palettes
- **Custom Fonts**: Space Grotesk (display) and Inter (body)
- **Custom Animations**: `fade-up`, `float-slow`, `marquee`
- **Custom Shadows**: `soft`, `glow` shadow utilities

Configuration file: `tailwind.config.js`

### TypeScript

TypeScript is configured with strict mode enabled for type safety:

- **Strict Mode**: Enabled for maximum type safety
- **Path Aliases**: `@/*` maps to `src/*`
- **Module Resolution**: Bundler mode for optimal Vite compatibility

Configuration files: `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`

### Vite

Vite is configured for optimal development and build performance:

- **React Plugin**: Fast Refresh enabled
- **Path Aliases**: `@` alias for `src` directory
- **Build Optimization**: Automatic code splitting and optimization

Configuration file: `vite.config.ts`

## 🌐 Deployment

This section covers multiple deployment options for hosting your website on the web.

### Option 1: Vercel (Recommended)

Vercel offers the easiest deployment with automatic CI/CD and excellent performance.

#### Step 1: Prepare Your Repository

```bash
# Ensure your code is committed and pushed to GitHub
git add .
git commit -m "Prepare for deployment"
git push origin main
```

#### Step 2: Deploy to Vercel

1. **Sign up/Login**: Go to [vercel.com](https://vercel.com) and sign up with your GitHub account

2. **Import Project**:
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings

3. **Configure Build Settings** (usually auto-detected):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete (usually 1-2 minutes)
   - Your site will be live at `your-project-name.vercel.app`

5. **Custom Domain** (Optional):
   - Go to Project Settings → Domains
   - Add your custom domain (e.g., `dangelov.visuals`)
   - Follow DNS configuration instructions

#### Vercel CLI (Alternative)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: Netlify

Netlify provides similar features to Vercel with a focus on static sites.

#### Step 1: Prepare Your Repository

```bash
# Ensure your code is committed and pushed to GitHub
git add .
git commit -m "Prepare for deployment"
git push origin main
```

#### Step 2: Deploy to Netlify

1. **Sign up/Login**: Go to [netlify.com](https://netlify.com) and sign up with GitHub

2. **Create New Site**:
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository

3. **Configure Build Settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (leave empty unless in subdirectory)

4. **Deploy**:
   - Click "Deploy site"
   - Wait for build to complete
   - Your site will be live at `your-project-name.netlify.app`

5. **Custom Domain**:
   - Go to Site Settings → Domain Management
   - Add your custom domain
   - Configure DNS as instructed

#### Netlify CLI (Alternative)

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

### Option 3: GitHub Pages

GitHub Pages is free hosting for static sites directly from your GitHub repository.

#### Step 1: Install gh-pages Package

```bash
npm install --save-dev gh-pages
```

#### Step 2: Update package.json

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### Step 3: Update vite.config.ts

Add base path configuration:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Replace with your GitHub repository name
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
```

#### Step 4: Deploy

```bash
# Build and deploy to GitHub Pages
npm run deploy
```

#### Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to Settings → Pages
3. Under "Source", select "gh-pages" branch
4. Your site will be available at `https://yourusername.github.io/your-repo-name/`

### Option 4: Cloudflare Pages

Cloudflare Pages offers fast global CDN and free hosting.

#### Step 1: Prepare Repository

```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

#### Step 2: Deploy to Cloudflare Pages

1. **Sign up**: Go to [pages.cloudflare.com](https://pages.cloudflare.com) and sign up

2. **Create Project**:
   - Click "Create a project"
   - Connect your GitHub account
   - Select your repository

3. **Configure Build**:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (or leave empty)

4. **Deploy**:
   - Click "Save and Deploy"
   - Your site will be live at `your-project.pages.dev`

5. **Custom Domain**:
   - Go to Project Settings → Custom domains
   - Add your domain and configure DNS

### Option 5: Traditional Web Hosting (cPanel, FTP)

For traditional hosting providers (shared hosting, VPS, etc.):

#### Step 1: Build the Project

```bash
npm run build
```

#### Step 2: Upload Files

1. **Connect via FTP/SFTP**:
   - Use FileZilla, Cyberduck, or your hosting provider's file manager
   - Connect to your server

2. **Upload dist folder contents**:
   - Navigate to your public HTML directory (usually `public_html` or `www`)
   - Upload ALL contents from the `dist/` folder
   - Ensure `index.html` is in the root directory

3. **Configure Server**:
   - Ensure your server supports SPA (Single Page Application) routing
   - Add a `.htaccess` file (for Apache) or configure Nginx rewrite rules

#### Apache .htaccess Configuration

Create a `.htaccess` file in your public directory:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### Nginx Configuration

Add this to your Nginx server block:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 🔧 Environment Variables

Currently, the project doesn't require environment variables. If you need to add them in the future:

1. Create a `.env` file in the root directory:
```bash
VITE_API_URL=https://api.example.com
VITE_API_KEY=your-api-key
```

2. Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

3. Add `.env` to `.gitignore` to keep secrets safe

## 📝 Available Scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build production-ready bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🎨 Customization

### Updating Content

- **Projects**: Edit `src/data/projects.ts` to add/modify projects
- **About Section**: Edit `src/components/AboutSection.tsx`
- **Services**: Edit `src/components/ServicesSection.tsx`
- **Contact Info**: Edit `src/components/ContactSection.tsx`
- **Hero Content**: Edit `src/components/Hero.tsx`

### Styling

- **Colors**: Modify `tailwind.config.js` to change color palette
- **Fonts**: Update font imports in `src/main.tsx` and `tailwind.config.js`
- **Animations**: Adjust Framer Motion animations in component files

### Images

- Replace images in `src/img/` directory
- Update image paths in component files
- Optimize images before adding (use tools like ImageOptim or Squoosh)

## 🐛 Troubleshooting

### Common Issues

#### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite
```

#### TypeScript Errors

```bash
# Check TypeScript configuration
npx tsc --noEmit

# Restart TypeScript server in your IDE
```

#### Port Already in Use

```bash
# Kill process on port 5173
# macOS/Linux
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Performance Optimization

1. **Image Optimization**: Compress images before adding to project
2. **Code Splitting**: Already configured in Vite
3. **Lazy Loading**: Images use `loading="lazy"` attribute
4. **Font Loading**: Fonts are loaded via @fontsource for optimal performance

## 📚 Additional Resources

- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lenis Documentation](https://lenis.studiofreight.com/)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 👤 Author

**Daniel Angelov**
- Portfolio: [dangelov.visuals](https://dangelov.visuals)
- Instagram: [@dangelov.ivanov](https://www.instagram.com/dangelov_ivanov/)
- Email: hello@dangelov.visuals

## 🙏 Acknowledgments

- Built with [Vite](https://vite.dev/) for blazing-fast development
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Smooth scrolling by [Lenis](https://lenis.studiofreight.com/)

---

**Made with ❤️ for independent cinematographers**
