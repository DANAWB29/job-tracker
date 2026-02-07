# UI Preview

## Login Page

```
┌─────────────────────────────────────────┐
│                                         │
│         ┌─────────────────────┐         │
│         │                     │         │
│         │   Job Tracker       │         │
│         │                     │         │
│         │   Sign in to manage │         │
│         │   your job apps     │         │
│         │                     │         │
│         │   Username          │         │
│         │   [____________]    │         │
│         │                     │         │
│         │   Password          │         │
│         │   [____________]    │         │
│         │                     │         │
│         │   [  Sign in  ]     │         │
│         │                     │         │
│         └─────────────────────┘         │
│                                         │
└─────────────────────────────────────────┘
```

## Dashboard (Jobs List)

```
┌──────────────────────────────────────────────────────────────┐
│  Job Applications              [+ Add Job]  [Logout]         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐   │
│  │   12   │ │   5    │ │   3    │ │   2    │ │   2    │   │
│  │ Total  │ │Applied │ │Interview│ │ Offer  │ │Rejected│   │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘   │
│   (click any card to filter)                                │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │ Senior Frontend Developer          [Applied]       │     │
│  │ Google                                             │     │
│  │ 📅 Applied on Feb 5, 2026                          │     │
│  │                                                     │     │
│  │ Applied via LinkedIn. Excited about this role!     │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │ Backend Engineer                   [Interview]     │     │
│  │ Microsoft                                          │     │
│  │ 📅 Applied on Feb 3, 2026                          │     │
│  │                                                     │     │
│  │ Phone screen scheduled for next week               │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │ Full Stack Developer               [Offer]         │     │
│  │ Amazon                                             │     │
│  │ 📅 Applied on Jan 28, 2026                         │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Add Job Form

```
┌──────────────────────────────────────────────────────────────┐
│  [← Back to Jobs]                                            │
│                                                              │
│  Add New Job Application                                     │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │                                                     │     │
│  │  Job Title *                                        │     │
│  │  [e.g. Senior Frontend Developer____________]      │     │
│  │                                                     │     │
│  │  Company *                                          │     │
│  │  [e.g. Google___________________________]          │     │
│  │                                                     │     │
│  │  Status *                                           │     │
│  │  [Applied ▼]                                        │     │
│  │                                                     │     │
│  │  Applied Date *                                     │     │
│  │  [02/07/2026]                                       │     │
│  │                                                     │     │
│  │  Notes                                              │     │
│  │  [Add any additional notes...____________]         │     │
│  │  [_______________________________________]          │     │
│  │  [_______________________________________]          │     │
│  │                                                     │     │
│  │  [  Save Application  ]  [ Cancel ]                │     │
│  │                                                     │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Color Scheme

### Status Badges:
- **Applied**: Blue background, blue text
- **Interview**: Amber background, amber text
- **Offer**: Green background, green text
- **Rejected**: Red background, red text

### UI Elements:
- **Primary Button**: Indigo background, white text
- **Secondary Button**: White background, gray border
- **Cards**: White background, subtle shadow
- **Background**: Light gray (#f9fafb)

## Responsive Behavior

### Desktop (> 768px)
- Statistics cards in a row (5 columns)
- Job cards full width
- Form centered with max-width

### Tablet (768px - 1024px)
- Statistics cards wrap to 2-3 per row
- Job cards full width
- Comfortable spacing

### Mobile (< 768px)
- Statistics cards stack vertically or 2 per row
- Job cards full width
- Touch-friendly buttons
- Optimized spacing

## Interactions

### Hover Effects:
- Buttons: Slight lift + shadow
- Cards: Subtle shadow increase
- Links: Color change

### Click Effects:
- Statistics cards: Filter jobs by status
- Add Job button: Navigate to form
- Logout: Clear session and redirect
- Form submit: Show loading state

### Loading States:
- "Loading..." text while fetching data
- "Signing in..." on login button
- "Saving..." on form submit
- Disabled buttons during operations

### Error States:
- Red border on invalid inputs
- Error message box with red accent
- Clear error descriptions

## Typography

```
Heading 1 (h1):     30px, Bold, Dark Gray
Heading 3 (h3):     18px, Semi-Bold, Dark Gray
Body Text:          14px, Regular, Dark Gray
Label:              14px, Medium, Dark Gray
Small Text:         12px, Regular, Medium Gray
Button:             14px, Medium, White/Dark Gray
```

## Spacing

```
Container Padding:  2rem (32px)
Card Padding:       1.5rem (24px)
Form Group Margin:  1rem (16px)
Button Padding:     0.625rem 1.25rem (10px 20px)
Gap Between Cards:  1rem (16px)
```

## Animations

- Smooth transitions: 0.2s ease
- Hover transforms: translateY(-1px)
- Button hover: Shadow increase
- Page transitions: Instant (React Router)

## Accessibility

- Semantic HTML elements
- Proper form labels
- Focus states on interactive elements
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Alt text for icons (where applicable)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- Lighthouse Score: 90+
- Bundle Size: < 200KB (gzipped)
