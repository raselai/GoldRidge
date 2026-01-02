# GOLDRIDGE - Next.js Implementation

A production-grade Next.js application with luxury design, video background support, and custom navigation layout.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **React 18** - Latest React features
- **Google Fonts** - Cinzel & Outfit fonts
- **Next/Image** - Optimized image loading

## Project Structure

```
GoldRidge/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Hero.tsx            # Main hero section
│   ├── AboutSection.tsx    # About/Services section (second section)
│   ├── ExperienceSection.tsx # Experience section (third section)
│   ├── ExcellenceSection.tsx # Excellence/Standards section (fourth section)
│   ├── ProjectsSection.tsx # Projects showcase section (fifth section)
│   ├── Logo.tsx            # SVG logo component (not used, kept for reference)
│   ├── Navigation.tsx      # Navigation with logo in center
│   └── VideoBackground.tsx # Video background with fallback
├── public/
│   ├── Logo.png            # Your actual logo image (161KB)
│   ├── hero-bg.mp4         # Hero section background video (4.8MB)
│   ├── about-bg.mp4        # About section background video (5.9MB)
│   ├── Experience-bg.jpeg  # Experience section background image (42KB)
│   └── ExcellenceSection-bg.jpg # Excellence section background image (172KB)
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript config
├── next.config.mjs         # Next.js config
└── package.json            # Dependencies
```

## Video Background

✅ **Active**: The video background is already implemented!

**Current setup**:
- Video file: `public/hero-bg.mp4` (4.8MB)
- The video automatically:
  - Autoplays on page load
  - Loops continuously
  - Is muted (required for autoplay)
  - Falls back to animated gradient if it fails
  - Logs loading status to browser console

**To change the video**, replace `public/hero-bg.mp4` with your own video, or update the path in `components/Hero.tsx`:
```tsx
<VideoBackground
  videoSrc="/your-video-name.mp4"
  fallbackEnabled={true}
/>
```

**Note**: File renamed from "Hero bg.mp4" to "hero-bg.mp4" (removed space for better compatibility)

## Adding Images to Projects Section

The Projects section is ready for images. To add them:

1. **Place your images** in the `public/projects/` folder:
   - `testing.jpg` - Gold and Silver Testing image
   - `melting.jpg` - Gold and Silver Melting image
   - `xrf-analysis.jpg` - XRF Quick Metal Analysis image

2. **Edit** `components/ProjectsSection.tsx` and uncomment the Image components:
   ```tsx
   <Image src="/projects/testing.jpg" alt="Gold and Silver Testing" width={400} height={300} className="w-full h-auto" />
   ```

3. **Add background image** (optional):
   - Place your background image in `public/` folder (e.g., `projects-bg.jpg`)
   - Uncomment line 11 in `ProjectsSection.tsx`
   - Comment out the temporary gradient background

## Media Optimization Tips

**Video optimization tips**:
- Use MP4 format (H.264 codec)
- Keep size under 10MB for best performance
- Recommended dimensions: 1920x1080 or higher
- Compress using HandBrake or FFmpeg for smaller file size


## Running the Project

### Development Server

The server is already running at:
**http://localhost:3000**

Open this URL in your browser to view the site.

### Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Sections

### 1. Hero Section
Main landing section with navigation, branding, and call-to-action
- ✅ Video background active (`hero-bg.mp4`)
- Navigation with logo
- Brand name and taglines
- Service description cards
- CTA button

### 2. About Section
Secondary section highlighting accuracy, purity, and trust with logo showcase
- ✅ Video background active (`about-bg.mp4`)
- "Where Gold Meets Trust" tagline
- "Accuracy in Gold and Silver Testing" heading
- PURITY/TRUST statements
- Fire Assay method description
- Large logo display with branding
- Glass morphism design elements

### 3. Experience Section
Trust and precision focused section with detailed company information
- ✅ Background image active (`Experience-bg.jpeg`)
- "Experience Precision You Can Trust" heading
- Gold-colored information box with ISO standards details
- Quote: "Accurate gold testing begins with expertise, integrity., and commitment."
- Large logo display
- "YOUR TRUST AND SUPPORT HELP US GROW" message

### 4. Excellence Section
Standards and services section showcasing laboratory capabilities
- ✅ Background image active (`ExcellenceSection-bg.jpg`)
- Large "GOLD" watermark text in background
- "Excellence That Defines GOLDRIDGE Laboratory" heading
- **Left side**:
  - Internationally Recognized Standards box
  - ISO 11426, ISO/IEC 17025, ISO 11596 standards
  - Quote: "Committed to excellence, trust, and accuracy"
- **Right side** - Combined services box containing all seven features:
  - Advanced XRF Testing
  - Comprehensive Testing
  - Trusted Partner
  - Timely Reporting
  - Confidentiality Guaranteed
  - Client-Focused Service
  - Professional Commitment

### 5. Projects Section
Real projects showcase with image cards
- **Ready for background image** - placeholder bokeh gradient included
- "Real Projects. Real Impact." heading (large, italic serif)
- **Three project cards** with rounded corners and white borders:
  - Gold and Silver Testing (left position)
  - Gold and Silver Melting (center position)
  - XRF Quick Metal Analysis (right position)
- Each card has a white pill-shaped label below
- GOLDRIDGE logo at bottom right
- "GOLD AND SILVER TESTING LABORATORY LLC" badge

## Features Implemented

### Navigation Layout
✅ **Custom navbar layout**: Home button first, then large logo, other menus on right
✅ Logo image (240px × 240px desktop, 160px mobile) from `public/Logo.png` with hover effects
✅ Logo positioned slightly down to sit above "GOLDRIDGE" text
✅ Layout: [Home] [Logo ↓] ................ [About] [Mission] [Vision] [Services]
✅ Navigation pills with active states and gold gradients
✅ Smooth hover animations with shimmer effects

### Background
✅ **Video background**: Using "hero-bg.mp4" (4.8MB molten gold video)
✅ Automatic fallback to animated gradient if video fails
✅ Cinematic molten gold animated gradient (fallback)
✅ Dramatic heat glow with pulsing effects
✅ Dark overlay for text readability
✅ Console logging for video load debugging

### Visual Design
✅ Luxury gold gradients and metallic finishes
✅ Glass morphism effects on badges and boxes
✅ Custom logo integration with drop shadow
✅ Exact typography and spacing from reference

### Interactive Elements
✅ CTA button with pulsing glow and ripple effect
✅ Logo hover effects (rotation and scale)
✅ Smooth transitions throughout
✅ Responsive design for all screen sizes

### Typography
✅ **Cinzel** - Luxury serif for headlines
✅ **Outfit** - Modern sans-serif for UI
✅ Precise letter spacing and sizing

### Animations
✅ Staggered fade-in animations
✅ Molten gold flow animation
✅ Heat glow pulsing
✅ Logo glow effect
✅ Gold shimmer on headlines
✅ CTA button pulse

### Responsive Design
✅ Desktop optimized (1200px+)
✅ Tablet responsive (768px-1199px)
✅ Mobile friendly (< 768px)

## Color Palette

| Variable | Color | Usage |
|----------|-------|-------|
| `gold-primary` | #FFD700 | Headlines, buttons |
| `gold-secondary` | #D4AF37 | Navigation, accents |
| `gold-dark` | #DAA520 | Shadows, depth |
| `gold-light` | #FFA500 | Highlights, glow |
| `amber` | #FFBF00 | Background gradients |
| `warm-yellow` | #FFE55C | Heat effects |
| `deep-brown` | #2B1D0E | Button text |
| `pure-black` | #0A0602 | Background base |

## Customization

### Modify Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  gold: {
    primary: '#FFD700',  // Change here
    // ...
  }
}
```

### Adjust Animations

Edit animation durations in `tailwind.config.ts`:

```typescript
animation: {
  'molten-flow': 'moltenFlow 8s ease-in-out infinite alternate',
  // Change 8s to desired duration
}
```

### Update Content

Edit `components/Hero.tsx` to change:
- Tagline text
- Description text
- Headlines
- Button text

## Browser Support

✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14+
✅ Opera 76+

## Performance

- Server-side rendering (SSR)
- Automatic code splitting
- Optimized font loading
- CSS-only animations where possible
- Responsive images

## Development Notes

- Uses Next.js App Router (not Pages Router)
- TypeScript for type safety
- Tailwind for utility-first CSS
- Custom animations defined in Tailwind config
- Client components for interactivity
- Exact typo preserved: "WHERE ACCURACY BUILD TRAUT"

## Next Steps

- [ ] Add routing for About, Mission, Vision, Services pages
- [ ] Implement contact form modal
- [ ] Add more sections below hero
- [ ] Integrate with backend API
- [ ] Add SEO optimization
- [ ] Implement analytics

---

**Built with Next.js. Designed for excellence.**
*WHERE ACCURACY BUILD TRAUT*
