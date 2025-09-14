# Tech Tree Map Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based with inspiration from strategy games and data visualization platforms like Civilization VI tech trees, D3.js network diagrams, and Linear's clean interface aesthetics.

**Key Design Principles**:
- Scientific precision with intuitive navigation
- Clear visual hierarchy emphasizing technological dependencies
- Immersive yet functional interface for complex data exploration

## Core Design Elements

### Color Palette
**Primary Colors (Dark Mode)**:
- Background: 220 15% 8% (deep navy-black)
- Surface: 220 12% 12% (elevated surfaces)
- Primary: 200 90% 60% (bright cyan for active nodes)
- Secondary: 280 60% 70% (purple for future tech)

**Accent Colors**:
- Historical Complete: 120 40% 50% (muted green)
- Current Development: 45 80% 65% (amber/orange)
- Future Speculative: 280 60% 70% (violet)
- Dependency Lines: 200 30% 40% (subdued blue)

### Typography
- **Primary Font**: Inter (Google Fonts) - clean, technical readability
- **Headings**: Inter 600-700 weight for node titles
- **Body**: Inter 400-500 for descriptions and UI text
- **Monospace**: JetBrains Mono for technical specifications

### Layout System
**Spacing Units**: Tailwind 2, 4, 8, 16 for consistent rhythm
- Node padding: p-4
- Section margins: m-8
- Icon spacing: gap-2
- Panel spacing: space-y-4

### Component Library

**Core Navigation**:
- Floating zoom/pan controls (top-right)
- Category filter sidebar (collapsible)
- Search bar with autocomplete
- Timeline scrubber (bottom)

**Tech Nodes**:
- Circular nodes (varying sizes by importance)
- Connection lines with animated flow indicators
- Hover states revealing dependency info
- Click-to-expand detail panels

**Data Displays**:
- Modal overlays for detailed tech information
- Dependency path highlighting
- Progress indicators for current developments
- Historical timeline markers

**Interactive Elements**:
- Smooth zoom/pan with momentum
- Node clustering by time periods
- Filterable categories with color coding
- Breadcrumb navigation for complex paths

### Visual Treatments

**Gradients**:
- Subtle radial gradients on active nodes (primary to darker variant)
- Background gradient overlay from deep navy to black
- Connection lines with subtle flow gradients

**Node Styling**:
- Completed tech: solid filled circles with subtle glow
- In-progress: pulsing border animation
- Future tech: dashed borders with lower opacity
- Prerequisites: connecting bezier curves with directional arrows

**Background**: 
- Dark starfield pattern (very subtle)
- Grid overlay for spatial reference (low opacity)
- No distracting imagery - focus on the tech tree data

### Animations
**Minimal and Purposeful**:
- Smooth zoom transitions (300ms ease-out)
- Node hover scale (subtle 1.05x growth)
- Connection line drawing on path selection
- Loading states for data fetching

No hero image needed - the interactive tech tree visualization serves as the primary visual element. The interface should feel like mission control for humanity's technological progress.