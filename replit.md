# Plant Disease Detection - AI-Powered Leaf Analysis

## Overview

This is a web application for detecting plant diseases through AI-powered leaf image analysis. Users can upload images of plant leaves, and the system provides disease identification, confidence scores, severity levels, and treatment recommendations. The application is built as a full-stack TypeScript solution with a React frontend and Express backend, designed as an MVP with simulated ML detection that can be replaced with real machine learning models in production.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized builds
- Wouter for lightweight client-side routing (alternative to React Router)

**UI Component Strategy**
- shadcn/ui components based on Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Material Design principles with scientific utility focus for trust and clarity in medical/agricultural contexts
- Custom CSS variables for theming (light/dark mode support)

**State Management**
- TanStack Query (React Query) for server state management, caching, and synchronization
- React hooks for local component state
- Custom hooks for reusable logic (e.g., `use-mobile`, `use-toast`)

**Design System**
- Inter font family via Google Fonts for modern, legible typography
- Spacing primitives using Tailwind's 4px-based scale
- Color system using HSL values with CSS custom properties for theme flexibility
- Elevation system through shadow utilities and hover effects

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- TypeScript for type safety across the stack
- Custom middleware for request logging and error handling

**API Design**
- RESTful API endpoints under `/api` prefix
- File upload handling via multer with memory storage
- JSON responses with consistent error handling
- Request body validation using Zod schemas

**ML Integration Pattern**
- Abstracted ML detection service (`ml-detector.ts`) that simulates disease detection
- Designed for easy replacement with actual TensorFlow.js or Python ML service integration
- Returns structured detection results with confidence scores, severity levels, and metadata

**Data Storage**
- In-memory storage implementation (`MemStorage` class) for MVP
- Interface-based design (`IStorage`) to enable easy migration to PostgreSQL/Drizzle ORM
- Prepared for database migration with Drizzle configuration and schema already defined

### Database Schema (Prepared for Migration)

**Analysis Model**
- Stores disease detection results with unique IDs, image URLs, disease names, confidence scores, severity levels, and timestamps
- Optional fields for affected area percentage and plant type
- Zod schemas for runtime validation and TypeScript type inference

**Disease Information**
- Static disease database with comprehensive treatment information
- Structured treatment steps categorized by type (chemical, organic, preventive)
- Prevention tips and symptom descriptions for user education

### External Dependencies

**UI Component Libraries**
- Radix UI primitives (@radix-ui/*) - Headless, accessible component foundations
- lucide-react - Icon library for consistent iconography
- class-variance-authority - Utility for managing component variants
- tailwind-merge & clsx - Class name composition utilities

**Form & Validation**
- react-hook-form - Performant form state management
- @hookform/resolvers - Integration layer for validation libraries
- zod - TypeScript-first schema validation for runtime type checking

**Database (Configured, Not Yet Used)**
- @neondatabase/serverless - Serverless PostgreSQL driver for Neon
- drizzle-orm - TypeScript ORM for type-safe database queries
- drizzle-zod - Generate Zod schemas from Drizzle tables

**File Handling**
- multer - Middleware for handling multipart/form-data file uploads
- Configured with memory storage and 10MB file size limits
- Image MIME type validation

**Development Tools**
- @replit/vite-plugin-* - Replit-specific development enhancements
- tsx - TypeScript execution for development server
- esbuild - Fast bundler for production server builds

**Session Management (Configured)**
- connect-pg-simple - PostgreSQL session store (ready for when database is added)

### Key Architectural Decisions

**Monorepo Structure**
- Shared types and schemas in `/shared` directory for type consistency across client and server
- Separate `/client` and `/server` directories with clear boundaries
- Path aliases configured in TypeScript and Vite for clean imports

**Type Safety Strategy**
- End-to-end TypeScript with strict compiler options
- Zod schemas as single source of truth for data validation
- Shared types between frontend and backend prevent API contract drift

**Progressive Enhancement Path**
- Current: In-memory storage with simulated ML detection
- Next: Database migration using prepared Drizzle schema
- Future: Real ML model integration through existing abstraction layer

**Image Handling Strategy**
- Memory storage for MVP simplicity
- File validation at multiple layers (multer filter, server validation)
- Designed for future migration to cloud storage (S3, Cloudinary) by changing storage strategy

**Styling Philosophy**
- Component-level styling with Tailwind utilities
- CSS custom properties for dynamic theming
- Hover and active states for tactile feedback
- Responsive design with mobile-first breakpoints