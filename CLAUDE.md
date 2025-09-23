# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Multi-page collage showcase website with three HTML pages, using vanilla JavaScript and CSS with third-party CDN libraries (Tailwind, AOS, GSAP).

## Development Commands

This is a static website with no build process. Development workflow:
- Open any HTML file directly in browser for preview
- All dependencies load via CDN (no npm/yarn required)
- Use live-server or similar for hot reload during development

## Architecture

### Page Structure
- Three pages: `index.html` (Home), `page-2.html` (Studios), `page-3.html` (Insights)
- Navigation managed by `scripts/common.js` with keyboard shortcuts (arrow keys, A/D, backspace)
- Page pager component with dial progress indicator at bottom-right

### Styling Approach
- BEM methodology for CSS classes
- `styles/common.css`: Shared components (site-stage, section-shell, media-grid, content-stack, page-pager)
- Page-specific CSS files override common styles

### JavaScript Organization
- `scripts/common.js`: Page navigation, pager controls, AOS initialization
- Page-specific scripts handle unique interactions per page
- Uses IIFE pattern to avoid global scope pollution

### Third-party Dependencies (via CDN)
- Tailwind CSS with forms/typography plugins
- AOS (Animate On Scroll) for animations
- GSAP for advanced animations
- Google Fonts: Plus Jakarta Sans

## GitHub Pages Deployment

Site deploys automatically from `main` branch root folder when changes are pushed.