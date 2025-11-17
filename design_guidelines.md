# Plant Disease Detection - Design Guidelines

## Design Approach

**Selected System:** Material Design with scientific utility focus
**Rationale:** Medical/agricultural tools require clarity, trust, and functional efficiency. Material's elevation system and clear information hierarchy supports the diagnostic nature of this application.

## Typography System

**Font Stack:**
- Primary: Inter (via Google Fonts) - clean, modern, highly legible
- Headings: 600-700 weight
- Body: 400-500 weight
- Technical data/results: 500 weight (slightly bolder for scan confidence)

**Hierarchy:**
- Page titles: text-4xl md:text-5xl font-bold
- Section headings: text-2xl md:text-3xl font-semibold
- Card titles: text-xl font-semibold
- Body text: text-base
- Captions/metadata: text-sm

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24
- Card gaps: gap-6 md:gap-8
- Form field spacing: space-y-4

**Container Strategy:**
- Main content: max-w-7xl mx-auto px-4
- Upload interface: max-w-3xl mx-auto
- Results cards: max-w-6xl grid layouts

## Core Components

### Hero Section
- Height: 60vh minimum
- Large hero image: Vibrant, healthy crop field or greenhouse environment with various plants
- Image treatment: Subtle gradient overlay (dark to transparent bottom-to-top)
- Content: Centered, white text with blurred background buttons
- CTA buttons: Primary "Upload Image" + Secondary "View Demo Results" with backdrop-blur-md

### Image Upload Interface
- Large drag-and-drop zone (min-h-96) with dashed border
- Icon: Large upload icon (size-16) from Heroicons
- States: Default, hover (border emphasis), dragging (background shift), uploaded (preview)
- Multiple upload support with thumbnail grid
- File format indicators and size limits clearly displayed

### Analysis Results Display
- Two-column layout (lg:grid-cols-2): Image preview left, results right
- Disease card with:
  - Disease name (text-2xl font-bold)
  - Confidence meter (progress bar with percentage)
  - Severity indicator (visual badge system)
  - Affected area highlighting (overlay on image)
  
### Treatment Recommendations
- Expandable accordion sections
- Icons for treatment types (chemical, organic, preventive)
- Step-by-step numbered lists
- Timeline indicators for treatment duration

### Results Gallery
- Masonry grid layout (3-4 columns desktop, 2 tablet, 1 mobile)
- Cards with:
  - Thumbnail image
  - Disease name overlay
  - Date analyzed
  - Quick stats (confidence %)
- Filter bar: Date range, disease type, severity level

### Information Cards
- Elevated cards (shadow-md hover:shadow-lg)
- 16px border-radius for soft, approachable feel
- Structured content: Icon + Heading + Description
- Grid layouts: 3 columns desktop, 2 tablet, 1 mobile for feature showcases

## Navigation
- Sticky header with backdrop blur
- Logo left, navigation center, Upload CTA right
- Mobile: Hamburger menu with slide-in drawer
- Quick actions: Upload, History, About

## Interaction Patterns
- Smooth transitions (transition-all duration-300)
- Loading states: Skeleton screens during analysis
- Progress indicators for ML processing
- Toast notifications for upload success/errors
- Image zoom on click in gallery

## Component Enrichment
**Header additions:**
- Trust indicator: "Powered by TensorFlow" badge
- User counter if applicable

**Footer includes:**
- Quick links (How it works, Supported diseases, API docs)
- Scientific accuracy disclaimer
- Data privacy statement
- Social proof: Research institution partnerships

**Upload section:**
- Sample images carousel ("Try with these examples")
- Supported file formats prominently displayed
- Camera capture option for mobile

## Images Strategy

**Hero:** Full-width agricultural scene - lush green plants in rows, morning light, professional photography style conveying health and growth

**Feature sections:** Real leaf disease examples with side-by-side healthy vs. diseased comparisons

**How It Works:** Illustrated diagrams showing upload → analysis → results flow

**Results Display:** Always show uploaded leaf image prominently with analysis overlay

## Accessibility
- High contrast for all text on images
- Alt text for all diagnostic images
- Keyboard navigation for upload interface
- Screen reader announcements for analysis results
- Focus indicators on all interactive elements

## Special Considerations
- Scientific credibility through clean, professional aesthetic
- Avoid overly playful design - balance approachability with authority
- Confidence scores must be visually prominent and easy to interpret
- Mobile-first for field usage by farmers/gardeners