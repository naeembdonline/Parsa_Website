# PARSA Website - Deployment Guide

## Overview
PARSA is a premium e-commerce website for Smart Bukhoor & Quran Speaker products in Bangladesh. Built with React 18, TypeScript, Vite, and Tailwind CSS.

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
The site will be available at `http://localhost:3000`

## Production Build

### 1. Build for Production
```bash
npm run build
```
This creates an optimized `dist/` folder with all static files.

### 2. Preview Production Build
```bash
npm run preview
```

## Deployment Options

### Option 1: Static Hosting (Recommended)

#### Vercel
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Vercel auto-detects Vite and builds automatically
4. Deploy!

#### Netlify
1. Push your code to GitHub
2. Import project in [Netlify](https://netlify.com)
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### Option 2: cPanel / Shared Hosting

1. Build the project locally:
   ```bash
   npm run build
   ```

2. Upload contents of `dist/` folder to your hosting:
   - Using File Manager: Upload to `public_html/`
   - Using FTP/SFTP: Upload to your web root

3. Create `.htaccess` file in `public_html/` (for SPA routing):
   ```apache
   RewriteEngine On
   RewriteBase /
   RewriteRule ^index\.html$ - [L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   ```

### Option 3: VPS / Dedicated Server

#### Using Nginx
1. Build the project:
   ```bash
   npm run build
   ```

2. Upload `dist/` contents to server:
   ```bash
   scp -r dist/* user@your-server:/var/www/parsa/
   ```

3. Configure Nginx (`/etc/nginx/sites-available/parsa`):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/parsa;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache static assets
       location /assets/ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

4. Enable site and restart Nginx:
   ```bash
   sudo ln -s /etc/nginx/sites-available/parsa /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

#### Using Apache
1. Upload `dist/` contents to `/var/www/html/parsa/`

2. Create `.htaccess` file:
   ```apache
   RewriteEngine On
   RewriteBase /
   RewriteRule ^index\.html$ - [L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   ```

## Environment Variables

Currently, the app uses localStorage for data persistence. For production with a backend, create `.env` file:

```env
VITE_API_URL=https://your-api.com
VITE_GOOGLE_ANALYTICS_ID=your-ga-id
```

## Admin Access

Default admin credentials:
- Username: `admin`
- Password: `admin123`

**Important:** Change these credentials after first login!

## Project Structure

```
parsa-website/
├── components/          # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── LandingPage.tsx
│   ├── AllProductsView.tsx
│   ├── ProductDetailView.tsx
│   ├── OrderFormView.tsx
│   ├── TrackOrderView.tsx
│   ├── WholesaleView.tsx
│   ├── ContactView.tsx
│   ├── Sidebar.tsx
│   ├── DashboardView.tsx
│   ├── OrderTableView.tsx
│   ├── AnalyticsView.tsx
│   ├── SettingsView.tsx
│   ├── InquiriesView.tsx
│   ├── MessagesView.tsx
│   ├── UsersView.tsx
│   └── Toast.tsx
├── services/
│   └── dataService.ts   # Data management
├── index.html
├── index.tsx
├── App.tsx
├── types.ts
├── constants.tsx
├── index.css
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Features

### Customer Features
- Product browsing with categories
- Product detail pages
- Order placement form
- Order tracking
- Wholesale inquiry form
- Contact form

### Admin Features
- Dashboard with analytics
- Order management
- Wholesale inquiry management
- Message management
- User management
- Settings (blacklist, delivery charges)

## Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Blank Page After Deploy
- Check browser console for errors
- Verify `base` path in `vite.config.ts` matches your hosting
- Check `.htaccess` or nginx config for SPA routing

### Images Not Loading
- Ensure image URLs are correct in `constants.tsx`
- For local images, place in `public/` folder

## Support

For issues or questions, contact:
- Email: support@parsa.life
- Phone: +880 1XXX-XXXXXX

## License

© 2026 PARSA. All rights reserved.
