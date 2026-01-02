Riya Rohilla — Personal Tech Portfolio

This is a single-page, vanilla HTML/CSS/JS portfolio designed to showcase frontend skills, projects, and experience with enhanced 3D effects and smooth transitions.

## 3D Effects & Transitions Added

### Hero Section
- **Photo**: Floating animation, gradient glow, 3D hover with scale & rotation, pulsing border effect
- **Name**: Multi-layered 3D text shadow, glowing animation, hover depth effect, gradient background layer
- **Content**: Staggered slide-in animations for tagline, description, and buttons
- **Buttons**: 3D lift on hover, shimmer effect, active press feedback, ghost button glow

### Navigation
- **Logo**: Scale on hover, pulsing dot animation
- **Links**: Underline reveal animation, vertical lift on hover, smooth color transitions

### Sections
- **Scroll Reveal**: 3D rotation entrance (rotateX) with fade and translateY
- **Parallax**: Subtle vertical shift based on scroll position
- **All Cards**: Perspective-based 3D tilt on hover

### Skills Section
- **Cards**: 3D hover tilt, gradient overlay fade-in, depth shadow, scale animation
- **Technical/Soft Skills**: Distinct hover states with color transitions

### Projects Section  
- **Cards**: Deep 3D rotation on hover, animated light sweep effect, enhanced shadows
- **Content**: Z-index layering for depth

### Experience Timeline
- **Dots**: Pulsing glow animation, scale on hover, ring expansion
- **Items**: Horizontal slide on hover, color transitions

### Learning Cards
- **3D Lift**: Hover transforms with translateZ, border glow, background shift

### Contact Section
- **Form**: Border glow on hover, input focus effects with cyan glow
- **Links**: Color shift and text shadow on hover

### Global Effects
- **Particle Background**: Animated particles with connecting lines
- **Smooth Scroll**: Native smooth scrolling for anchor links
- **Enhanced Tilt**: Smooth interpolation-based 3D tilt using requestAnimationFrame
- **Parallax**: Subtle vertical shift on scroll

## How to use
1. **Add your photo**: Place your photo as `photo.jpg` in the same folder as `index.html`, or update the `src` attribute in the HTML to point to your image file.
2. **Update project links**: In `index.html`, replace the placeholder URLs in the project links:
   - Replace `https://your-demo-link.com/...` with your live demo URLs
   - Replace `https://github.com/riyarohilla/...` with your actual GitHub repository URLs
3. Open `index.html` in a browser (Chrome/Firefox recommended).
4. The site uses a canvas-based particle background, scroll reveal, and tilt interactions.
5. The contact form saves messages to `localStorage` (frontend-only).

## Files
- `index.html` — main markup
- `styles.css` — styling and 3D visual rules
- `script.js` — interactions: particles, tilt, reveals, form handling

## Performance Notes
- Uses `transform` and `opacity` for smooth 60fps animations
- RequestAnimationFrame for efficient updates
- CSS `will-change` hints for optimized rendering
- Perspective and transform-style:preserve-3d throughout

## Notes
- Desktop-first layout. Small screens get a reasonable fallback but the design targets larger viewports.
- No external libraries or frameworks used.

## Customization
- Update contact email & links in `index.html`.
- Tweak colors in `styles.css` via CSS variables at the top.
- Adjust 3D intensity by changing rotation degrees and translateZ values.

Enjoy!