# Employee Onboarding Application Design Guidelines

## Design Approach
**System-Based Design**: Material Design principles adapted for enterprise HR workflows
- Clean, professional aesthetic prioritizing data clarity and form usability
- Consistent component patterns for predictable user experience
- Focus on efficiency and task completion over visual flourish
- Progressive disclosure to manage information density

## Typography

**Font Family**: Google Fonts via CDN
- Primary: Inter (body text, forms, UI elements)
- Headings: Inter Semi-Bold/Bold

**Type Scale**:
- Page Titles: text-3xl (30px) font-bold
- Section Headers: text-xl (20px) font-semibold
- Card Titles: text-lg (18px) font-medium
- Body Text: text-base (16px) font-normal
- Labels: text-sm (14px) font-medium
- Helper Text: text-xs (12px) font-normal

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-6, p-8
- Section spacing: mb-8, mb-12
- Element gaps: gap-4, gap-6
- Form field spacing: space-y-4

**Container Structure**:
- Application max-width: max-w-7xl mx-auto
- Form containers: max-w-3xl mx-auto
- Dashboard grid: grid-cols-1 lg:grid-cols-3 gap-6
- Two-column layouts: grid-cols-1 md:grid-cols-2 gap-8

## Component Library

### Navigation
- Top navigation bar with company logo, user profile, notifications
- Sidebar navigation for admin sections (Dashboard, New Joiners, Documents, Settings)
- Breadcrumb trail for multi-step processes

### Form Components
**Input Fields**:
- Consistent height: h-12
- Border radius: rounded-lg
- Full-width labels above inputs
- Validation states with inline error messages below fields
- Required field indicators (asterisk in label)

**Form Sections**:
- Group related fields in bordered cards with section headers
- Multi-step form with progress indicator at top
- Sections: Personal Information, Position Details, Compensation, Equity Details, Documents

### Data Display
**Status Badges**: Small rounded pills (px-3 py-1 rounded-full text-xs)
- Pending, Sent, Signed, Complete states

**Cards**: 
- Elevation via subtle border and shadow
- Padding: p-6
- Rounded corners: rounded-xl
- Hover state with subtle shadow increase

**Tables** (Admin Dashboard):
- Striped rows for readability
- Sortable column headers
- Action buttons in right column
- Sticky header on scroll

### Interactive Elements
**Primary Buttons**: 
- Height: h-12
- Padding: px-8
- Border radius: rounded-lg
- Font: text-base font-semibold

**Secondary Buttons**: 
- Outlined variant with border-2
- Same sizing as primary

**Icon Buttons**: 
- Size: w-10 h-10
- Centered icon placement

### Overlays
**Modals**: 
- Max-width: max-w-2xl
- Centered positioning
- Backdrop overlay with opacity
- Close button in top-right

**Toast Notifications**: 
- Top-right positioning
- Auto-dismiss after 5 seconds
- Success/error variants

## Icons
**Library**: Heroicons via CDN
- Use outline variant for navigation and secondary actions
- Use solid variant for active states and primary actions
- Consistent size: w-5 h-5 for inline, w-6 h-6 for standalone

## Images
**Minimal Image Usage**: This is a data-focused application
- Company logo in navigation (h-8)
- Empty state illustrations for dashboard when no data exists
- User avatar placeholders in profile section (w-12 h-12 rounded-full)
- Optional: Small decorative graphic on form completion confirmation

**No Hero Section**: Application launches directly into functionality

## Animations
**Minimal Motion**:
- Form validation: Shake animation on error
- Success states: Checkmark fade-in
- Page transitions: Simple fade
- Loading states: Spinner on buttons during submission