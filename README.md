# Olukoju BestChoice Portfolio

A modern, high-performance portfolio website for Olukoju BestChoice, a social media strategist.

## 🚀 Features

- **Next.js 14** with App Router
- **Tailwind CSS 3.4** for styling
- **GSAP + ScrollTrigger** for smooth animations and parallax effects
- **Glassmorphism design** with backdrop blur effects
- **Dark mode first** with custom color palette
- **Responsive design** optimized for all devices
- **Accessibility features** with motion reduction toggle
- **SEO optimized** with meta tags and structured data
- **CMS integration** with Netlify CMS for easy content management
- **Form handling** with FormSubmit.co integration
- **Performance optimized** with lazy loading and image optimization

## 🎨 Design System

- **Colors**: 
  - Background: `#0A0A0A`
  - Text: `#FAFAFA`
  - Accent: `#00FFD1`
- **Typography**: 
  - Body: Inter (Google Fonts)
  - Headings: JetBrains Mono (Google Fonts)
- **Glass Cards**: `backdrop-blur-md` with `bg-white/5` and `border-white/10`

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/olukoju-portfolio.git
cd olukoju-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Building for Production

```bash
npm run build
npm run export
```

This will create an optimized static version in the `out` folder, ready for deployment.

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/olukoju-portfolio)

### Netlify

1. Build command: `npm run build && npm run export`
2. Publish directory: `out`

### GitHub Pages

1. Enable GitHub Pages in repository settings
2. Set source to GitHub Actions
3. Push to main branch to trigger deployment

## 📝 Content Management

The site includes Netlify CMS integration for easy content editing:

1. Navigate to `/admin` on your deployed site
2. Login with GitHub (configure in Netlify Identity)
3. Edit content through the CMS interface
4. Changes are saved as Git commits and trigger automatic rebuilds

### Editable Content

- Hero section text
- About section content
- Core competencies
- Results statistics
- Testimonials
- Services offered
- Process steps
- Contact information
- Footer details

## 🎨 Customization

### Colors

Update the color scheme in `tailwind.config.js`:

```javascript
colors: {
  'bg-dark': '#0A0A0A',
  'text-light': '#FAFAFA',
  'accent-cyan': '#00FFD1',
}
```

### Images

Replace images in the `/public/images/` directory:

- Profile image: Update URL in About component
- Hero background: Update URL in Hero component
- Project images: Replace generated placeholders in `/public/images/projects/`

### Content

All text content can be edited through:
1. **Direct code editing** in components
2. **Netlify CMS** at `/admin` route
3. **JSON files** in `/content/` directory (when using CMS)

## 🎯 Performance

The site is optimized for performance with:

- **Lighthouse Score**: ≥95 desktop, ≥90 mobile
- **Image optimization**: WebP format with fallbacks
- **Lazy loading**: Off-screen images
- **Critical CSS**: Inlined
- **Static generation**: Pre-rendered pages

## ♿ Accessibility

- **Motion reduction**: Automatic fallback for users who prefer reduced motion
- **Keyboard navigation**: All interactive elements are focusable
- **ARIA labels**: Screen reader support
- **Color contrast**: WCAG AA compliant (≥4.5:1)
- **Alt text**: All images have descriptive alt text

## 📱 Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Development Tools

- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Type safety
- **Husky**: Git hooks (optional)

## 📄 License

This project is created for Olukoju BestChoice. All rights reserved.

## 🤝 Support

For questions or support, please contact:
- Email: sunshinesocialss@gmail.com
- Instagram: @thesunshinesocials
- Phone: +234 811 775 6100

---

Built with ❤️ using Next.js, Tailwind CSS, and GSAP.# Akosua-Portfolio
