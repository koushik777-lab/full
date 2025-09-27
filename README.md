# Project Overview

This is a full-stack business website application for spiritual and travel services.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Radix UI
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Build**: Vite for frontend, ESBuild for backend
- **Package Manager**: npm

## Architecture
- **Monorepo structure** with shared types
- **Client-server architecture** with Express serving both API and static files
- **Development**: Vite dev server with HMR
- **Production**: Built static files served by Express

## Key Features
- User authentication (login/register)
- Product catalog management
- Travel packages booking
- Accommodation services
- Spiritual services (Shraddha packages)
- Customer enquiries system
- Admin dashboard
- Banner management

## Database Schema
Tables:
- `users` - User authentication and profiles
- `products` - Product catalog
- `travels` - Travel packages
- `accommodations` - Accommodation services
- `shraddha_packages` - Spiritual service packages
- `enquiries` - Customer enquiries
- `banners` - Homepage banners

## Recent Changes (Sep 20, 2025)
- ✅ Fixed server configuration to use port 5000 for Replit environment
- ✅ Configured Vite to allow all hosts for Replit proxy
- ✅ Set up PostgreSQL database and ran migrations
- ✅ Configured development workflow
- ✅ Set up deployment configuration (autoscale)
- ✅ Verified application runs successfully
- ✅ **NEW**: Implemented comprehensive file upload system for admin panel
- ✅ **NEW**: Added dual input modes (file upload + URL) for all admin forms
- ✅ **NEW**: Verified accommodation image carousel for users
- ✅ **NEW**: Added static file serving for uploaded images

## Development Setup
- **Database**: PostgreSQL (already provisioned in Replit)
- **Port**: 5000 (configured for Replit environment)
- **Dev command**: `npm run dev`
- **Build command**: `npm run build`
- **Start command**: `npm start`

## User Preferences
- Project follows existing structure and conventions
- Uses TypeScript throughout for type safety
- Modern React patterns with hooks
- Clean separation between frontend and backend

## Project Status
- ✅ **READY FOR USE** - Application is fully configured and running
- Database schema is set up and ready
- Development server is running on port 5000
- Deployment configuration is complete