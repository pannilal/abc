# Smart Study Companion - Design Guidelines

## Design Approach
**System:** Material Design principles adapted for focus-oriented productivity, prioritizing clarity, minimal distraction, and mobile-first interactions. Drawing inspiration from productivity apps like Forest, Notion, and Habitica for gamification elements.

## Typography System

**Font Family:** Inter (Google Fonts) for all text - clean, readable, optimized for screens

**Hierarchy:**
- Screen Titles: text-2xl font-bold (24px)
- Section Headers: text-lg font-semibold (18px)  
- Primary Content: text-base font-medium (16px)
- Secondary/Meta: text-sm (14px)
- Timer Display: text-6xl font-bold (60px) - prominent, easy to read at a glance

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4, p-6
- Section spacing: space-y-6, gap-4
- Screen margins: px-4, py-6

**Mobile-First Grid:**
- Single column layout for all screens (max-w-md mx-auto centered)
- Safe area padding for notched devices: pt-safe-top pb-safe-bottom
- Bottom navigation bar: fixed bottom, h-16, safe padding

## Core Components

**Navigation:**
- Bottom Tab Bar: 4 icons (Home, Timer, Progress, Settings) with labels, fixed position, elevated shadow
- Back buttons: Top-left arrow icon, tap area minimum 44x44px
- All interactive elements maintain 44x44px minimum touch targets

**Buttons:**
- Primary CTA: Rounded-full, px-8, py-4, text-base font-semibold, w-full on mobile
- Secondary: Rounded-lg, px-6, py-3, border-2
- Icon buttons: Rounded-full, p-3, centered icon
- Timer controls: Large circular buttons (80x80px) with play/pause icons

**Cards:**
- Rounded-2xl, p-6, shadow-lg for all content containers
- Leaderboard items: Rounded-xl, p-4, flex layout with rank badge + name + hours
- Progress stats: Grid of 2-column cards showing metrics (total hours, streak, sessions)

**Timer Display:**
- Center-screen circular progress ring (200px diameter) with time inside
- Animated stroke progress matching study duration
- Start/Pause button directly below timer circle

**Progress Visualizations:**
- Horizontal progress bars: h-3, rounded-full, animated fill
- Weekly chart: Simple bar chart showing 7 days, minimal grid lines
- Streak flame icon with count badge

**Modal/Popups:**
- Break reminder: Centered card overlay, rounded-2xl, p-8, backdrop blur
- Full-screen modal for settings and detailed views
- Close button: Top-right X icon

## Screen Layouts

**Home Screen:**
- Header: App name + motivational subtitle
- Quick stats card: Today's study time + current streak
- 4 large action buttons in 2x2 grid: Start Session, View Progress, Leaderboard, Settings
- All buttons with relevant icons (book, chart, trophy, gear)

**Study Timer Screen:**
- Minimal header with back button
- Central circular timer with progress ring
- Session duration label below timer
- Large Start/Pause button (rounded-full)
- Stop Session button (secondary style, smaller)
- Current session stats footer card

**Progress Screen:**
- Stats grid: 3 cards showing Total Hours, Current Streak, Total Sessions
- Weekly activity chart
- All-time achievements section with badges
- Scrollable content with pull-to-refresh

**Leaderboard Screen:**
- Your rank card at top (highlighted with subtle border)
- Scrollable list of friend rankings (rank number, avatar placeholder, name, study hours)
- Top 3 get special badge icons (gold/silver/bronze indicators)
- Challenge friend button at bottom

**Settings Screen:**
- Grouped list items:
  - Notifications toggle switch
  - Daily reminder time picker
  - Reset all data (destructive action, requires confirmation)
- Version info at bottom

## Animations

Use sparingly and purposefully:
- Timer ring: Smooth stroke animation as time counts
- Page transitions: Subtle slide-in from right (150ms)
- Button press: Scale down to 0.95 on tap
- Streak increment: Brief scale + fade celebration when streak increases
- Break reminder: Gentle fade-in with backdrop blur

## Icons

**Library:** Heroicons (outline style for navigation, solid for active states)

**Icon Usage:**
- Navigation tabs: Home, Clock, ChartBar, Cog
- Home buttons: BookOpen, ChartPie, Trophy, AdjustmentsHorizontal  
- Timer: Play, Pause, Stop
- Break reminder: LightBulb or Sparkles
- Settings: Bell (notifications), ArrowPath (reset)

## Accessibility

- All interactive elements: min 44x44px touch targets
- Focus indicators: ring-2 ring-offset-2 on keyboard navigation
- ARIA labels on icon-only buttons
- High contrast text (maintain WCAG AA minimum)
- Screen reader announcements for timer updates and notifications

## Mobile Optimizations

- Install prompt for PWA capability
- Prevent text selection on UI chrome
- Lock orientation to portrait on timer screen
- Haptic feedback on timer start/stop (if supported)
- Keep screen awake during active study sessions
- Local storage fallback with error handling

## Key Interactions

- Swipe right on leaderboard items to see detailed stats
- Pull down to refresh progress data
- Long-press on streak counter to see streak history
- Tap timer circle to pause/resume (in addition to button)
- Shake device to extend break by 1 minute (optional delight)

This creates a clean, focused study companion that feels native on mobile while being motivational without distraction.