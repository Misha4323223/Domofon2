# Overview

This is a full-stack web application for a Russian intercom service company ("Домофонная Служба"). The application serves as a business website featuring service information, company details, and contact forms, enhanced with an AI-powered chat widget for customer support. The system is built with a modern React frontend, Express.js backend, and PostgreSQL database, utilizing Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API structure with organized route handlers
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request/response logging for API endpoints

## Data Storage
- **Primary Database**: PostgreSQL via Neon Database serverless connection
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema Structure**: 
  - Users table for authentication
  - Tickets table for customer support requests
  - Chat messages table for AI chat conversations
- **Migration System**: Drizzle Kit for database schema versioning

## Development Architecture
- **Monorepo Structure**: Shared types and schemas between client and server
- **TypeScript Configuration**: Unified type checking across the entire stack
- **Build Process**: Separate build processes for client (Vite) and server (esbuild)
- **Development Server**: Hot reload with Vite dev server integration

## Key Features
- **Business Website**: Multi-section landing page with service information
- **AI Chat Widget**: Customer support chat interface with session management
- **Ticket System**: Customer inquiry form and ticket management
- **Responsive Design**: Mobile-first responsive layout with Tailwind CSS
- **Type Safety**: End-to-end TypeScript implementation with shared schemas

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting via `@neondatabase/serverless`
- **Connection**: Environment-based DATABASE_URL configuration

## UI Component Library
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel component for content presentation

## Development Tools
- **Drizzle Kit**: Database migration and schema management
- **Zod**: Runtime type validation and schema definition
- **TanStack React Query**: Server state management and caching
- **Vite**: Fast development server and build tool for frontend

## Styling and Design
- **Tailwind CSS**: Utility-first CSS framework
- **Class Variance Authority**: Component variant management
- **Clsx**: Conditional className utility

## Chat Integration
- **AI Service**: Integration ready for GigaChat API (referenced in server routes)
- **Session Management**: UUID-based chat session tracking