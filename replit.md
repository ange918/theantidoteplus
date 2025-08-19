# Replit MD

## Overview

The Antidote Plus is a French hair salon website featuring a modern, elegant design with a focus on showcasing the salon's work and values. The site includes a landing page, main content sections (about, values, testimonials, contact), and a dedicated gallery page for displaying hair styling work. Built with vanilla HTML, CSS, and JavaScript, it emphasizes responsive design and smooth user interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static Site Structure**: Pure HTML/CSS/JavaScript implementation without frameworks
- **Page Architecture**: Multi-page structure with `index.html` as the main page and `gallery.html` as a separate gallery showcase
- **Component-Based Styling**: CSS organized with reusable classes and CSS custom properties for consistent theming
- **Responsive Design**: Mobile-first approach with burger menu navigation for smaller screens

### Design System
- **Color Palette**: Wine Red (#722F37) and White (#FFFFFF) as primary colors, creating an elegant and sophisticated salon aesthetic
- **Typography**: Montserrat font family with multiple weights (300, 400, 600, 700) from Google Fonts
- **Layout System**: Container-based layout with max-width constraints and centered content

### User Experience Patterns
- **Landing Page Transition**: Initial splash screen with "Découvrez-moi" (Discover me) button that fades into main content
- **Smooth Navigation**: Scroll-based header behavior and mobile menu toggles
- **Progressive Disclosure**: Landing page acts as an introduction before revealing full site content

### JavaScript Architecture
- **Modular Approach**: Separate JS files for different pages (`main.js` for index, `gallery.js` for gallery)
- **Event-Driven**: DOM-ready event listeners with delegated event handling
- **Shared Functionality**: Common features like burger menu implemented across both pages

### Styling Strategy
- **CSS Custom Properties**: Centralized color and styling variables for maintainability
- **Transition System**: Consistent animation timing and easing across all interactive elements
- **Shadow and Depth**: Subtle box-shadows for visual hierarchy

## External Dependencies

### Fonts and Assets
- **Google Fonts**: Montserrat font family loaded via CDN
- **Font Optimization**: Preconnect hints for improved loading performance

### Browser APIs
- **DOM API**: For element manipulation and event handling
- **Scroll API**: For header behavior and page transitions
- **CSS Transitions**: For smooth animations and state changes

Note: The project currently has no backend dependencies, databases, or external service integrations. It's designed as a purely client-side static website suitable for hosting on any web server or CDN.