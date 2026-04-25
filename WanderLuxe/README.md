# RoVista - Premium Luxury Travel Agency Website 

A stunning, production-ready luxury travel agency website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**. Designed to showcase premium travel experiences with modern UI/UX, smooth animations, and complete responsiveness.

##  Features

### Core Features
- **5 Fully Responsive Pages:**
  - Home with hero section and featured destinations
  - About Us with team profiles and awards
  - Destinations with filtering and search
  - Tour Packages with detailed cards
  - Contact Us with maps and FAQ

- **Modern Design Elements:**
  - Glassmorphism effects and gradients
  - Smooth scroll-reveal animations
  - Premium color palette (Deep Blue, Gold, White)
  - Cinematic hero banners with video backgrounds
  - Elegant typography and spacing

- **Interactive Features:**
  - Destination filtering by region
  - Search functionality for destinations
  - Booking modal popup
  - Contact form with validation
  - Newsletter subscription
  - FAQ accordion

### Advanced Features
- **Loading Animation** - Elegant preloader with branding
- **Dark Mode Toggle** - Theme switching with localStorage
- **Sticky Navigation** - Smooth scroll effects and hamburger menu
- **Mobile Hamburger Menu** - Fully functional mobile navigation
- **Scroll Reveal Animations** - Elements animate as they come into view
- **Number Counter Animation** - Stats count up on scroll
- **Floating WhatsApp Button** - Quick contact option
- **Package Booking Modal** - Beautiful modal popup for bookings
- **Smooth Scrolling** - Elegant scroll behavior throughout
- **Form Validation** - JavaScript validation for all forms
- **Responsive Design** - Works perfectly on all devices
- **Scroll to Top Button** - Fixed button for easy navigation
- **Touch/Swipe Detection** - Mobile-friendly interactions

##  Tech Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with animations and transitions
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **Font Awesome** - Icon library
- **Google Fonts** - Premium typography
- **Pexels/Unsplash** - High-quality images

## Project Structure

```
WanderLuxe/
│
├── index.html              # Home page
├── about.html              # About Us page
├── destinations.html       # Destinations page with filtering
├── packages.html           # Tour Packages page
├── contact.html            # Contact Us & FAQ page
│
├── css/
│   └── style.css           # Complete styling (1000+ lines)
│
├── js/
│   └── script.js           # All functionality (500+ lines)
│
├── images/                 # Image assets folder
│
└── README.md              # This file
```

##  Features Breakdown

### 1. Navigation & Header
- Fixed sticky navbar with scroll detection
- Smooth navigation links with hover effects
- Mobile hamburger menu with toggle
- Dark mode theme switcher
- Active page indicator

### 2. Hero Section
- Full-screen hero with video background
- Animated title and subtitle
- Call-to-action buttons
- Scroll indicator animation

### 3. Statistics Section
- Animated counters (150+, 25000+, 500+, 20+)
- Glassmorphic card design
- Triggers on scroll

### 4. Destinations
- Responsive grid layout
- Hover effects with image zoom
- Overlay with destination names
- Filter by region (All, Asia, Europe, Americas, Africa)
- Search functionality
- Rating and pricing information

### 5. Why Choose Us
- 6 feature cards with icons
- Hover animations
- Icon library integration

### 6. Testimonials
- Customer reviews with star ratings
- Avatar badges with initials
- Responsive grid

### 7. Packages
- 6 premium package cards
- Detailed highlights with checkmarks
- Pricing information
- Badge system (Popular, Premium, Romantic, Luxury, Adventure)
- Custom package section

### 8. Contact
- Contact information cards
- Embedded Google Map
- Contact form with validation
- FAQ accordion
- Social media links

### 9. Footer
- Multi-column layout
- Quick links
- Services list
- Contact information
- Social media integration
- Copyright notice

### 10. Special Features
- **Loading Animation** - 2-second preloader
- **Dark Mode** - Toggle with localStorage persistence
- **WhatsApp Button** - Floating button with link
- **Modals** - Beautiful booking popup
- **Form Validation** - Email and required field checks
- **Scroll Effects** - Parallax, reveal animations
- **Responsive** - Mobile-first design

##  Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Basic knowledge of HTML, CSS, JavaScript (optional)




##  Customization

### Change Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #1a3a52;      /* Dark blue */
    --secondary-color: #d4af37;    /* Gold */
    --accent-color: #00a8e8;       /* Light blue */
}
```

### Update Content
- Edit text directly in HTML files
- Replace images in `images/` folder
- Update links and contact information

### Add More Destinations
Add new cards in `destinations.html`:
```html
<div class="dest-card reveal" data-region="asia">
    <!-- Card content -->
</div>
```

### Add More Packages
Add new packages in `packages.html`:
```html
<div class="package-card reveal">
    <!-- Package content -->
</div>
```

##  Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

All pages are fully responsive and tested on various devices.

