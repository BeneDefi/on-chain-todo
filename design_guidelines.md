# Design Guidelines: On-Chain To-Do List Application

## Design Approach
**System-Based with Linear/Notion Inspiration** - Modern productivity tool aesthetic with clear information hierarchy and efficient task management workflows. Drawing from Linear's typography precision and Notion's spatial organization.

## Core Design Principles
1. **Information Clarity**: Task data must be instantly scannable
2. **Action Efficiency**: Primary actions (add, complete, delete) within one click
3. **Mobile-First**: Touch-friendly targets, optimized vertical layouts
4. **Web3 Transparency**: Blockchain states clearly communicated

---

## Typography System
- **Headings**: Inter or Manrope (via Google Fonts)
  - H1: text-3xl md:text-4xl font-bold
  - H2: text-2xl md:text-3xl font-semibold
  - H3: text-xl font-semibold
- **Body**: text-base (task content), text-sm (metadata)
- **Mono**: font-mono text-xs (wallet addresses, transaction hashes)

## Layout & Spacing
**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card gaps: gap-4
- Mobile: Reduce to p-4, space-y-4

**Container Strategy**:
- Max width: max-w-5xl mx-auto for main content
- Mobile: px-4, Desktop: px-6 lg:px-8

---

## Component Library

### 1. Navigation Header
- Fixed top position with subtle border-bottom
- Left: App logo + title "On-Chain Tasks"
- Right: Wallet connection button with address/status
- Mobile: Hamburger menu for secondary actions
- Height: h-16

### 2. Hero/Dashboard Section (Compact)
- No traditional hero - prioritize immediate task interface
- Stats bar showing: Total Tasks, Completed, Pending, On-Chain Status
- 2-4 column grid (responsive): grid-cols-2 md:grid-cols-4
- Each stat card: p-4, rounded-lg, border

### 3. Task Input Form
- Prominent positioned at top of task area
- Single-line input with inline "Add Task" button (mobile)
- Expandable form for advanced features (desktop):
  - Priority dropdown (High/Medium/Low)
  - Category tags input
  - Due date picker
  - Description textarea
- Form width: full on mobile, max-w-2xl centered on desktop

### 4. Task List Display
- **List View** (primary): Vertical stack with dividers
  - Each task: flex row with checkbox left, content center, actions right
  - Task height: min-h-16 with p-4
  - Completed tasks: opacity-60 with line-through
  - Priority indicator: colored left border (border-l-4)
  
- **Task Card Structure**:
  - Title: font-semibold text-lg
  - Metadata row: flex gap-4 (category badge, due date, timestamp)
  - Action buttons: Edit, Delete (icon buttons, h-8 w-8)

### 5. Filtering & Sorting
- Horizontal tabs/pills: All, Active, Completed
- Dropdowns: Sort by (Date, Priority), Filter by Category
- Mobile: Collapsible filter drawer
- Position: Sticky below header

### 6. Web3 Connection States
- **Connected**: Show truncated address with status indicator
- **Disconnected**: "Connect Wallet" CTA button
- **Loading**: Skeleton loaders for tasks
- **Transaction Pending**: Toast notification with spinner + tx link

### 7. Empty States
- Friendly illustration placeholder (use simple SVG or emoji)
- "No tasks yet" message with "Create your first task" CTA
- Different states for: No tasks, No filtered results, Wallet not connected

### 8. Modals/Drawers
- Task detail/edit: Slide-in drawer from right (desktop), bottom sheet (mobile)
- Delete confirmation: Centered modal with overlay
- Transaction status: Toast notifications (top-right)

---

## Responsive Breakpoints
- **Mobile (< 768px)**: Single column, stacked layout, bottom navigation
- **Tablet (768px - 1024px)**: 2-column grids where applicable
- **Desktop (> 1024px)**: Full feature display, side-by-side layouts

**Mobile Optimizations**:
- Touch targets: min-h-12 for all interactive elements
- Bottom action bar for primary task actions
- Swipe gestures for complete/delete
- Collapsible filters and advanced options

---

## Interactive Elements
- **Buttons**: Rounded (rounded-md to rounded-lg), clear hierarchy
  - Primary: Solid with medium weight
  - Secondary: Outlined
  - Danger: For delete actions
- **Checkboxes**: Large (w-5 h-5), rounded corners
- **Badges**: rounded-full px-3 py-1 text-xs (priority, category tags)
- **Loading States**: Skeleton screens, not spinners for content
- **Transitions**: transition-all duration-200 for smooth state changes

---

## Accessibility
- Keyboard navigation for all task operations
- ARIA labels for icon-only buttons
- Focus visible indicators on all interactive elements
- Screen reader announcements for task completion/deletion
- High contrast ratios for text readability

---

## Web3 UX Patterns
- Transaction confirmation: Clear gas estimate + action description
- Blockchain confirmations: Progress indicator (Pending → Confirmed)
- Error states: Plain language explanations with retry options
- BaseScan links: External link icon for transaction details

---

## Layout Structure
```
[Fixed Header: Logo + Wallet]
[Stats Dashboard: 4-column grid]
[Task Input Form: Prominent]
[Filters/Tabs: Sticky]
[Task List: Scrollable area]
[Mobile: Bottom action bar]
```

**No animations except**:
- Smooth checkbox transitions
- Fade-in for new tasks
- Drawer/modal slide animations

This design prioritizes **clarity, efficiency, and mobile usability** for a professional blockchain-powered productivity tool.