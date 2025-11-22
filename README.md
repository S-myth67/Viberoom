# Viberoom - Landing Page

A beautiful, animated landing page built with Next.js, featuring shaders, motion effects, and modern UI design. The concept is a platform where strangers connect, meet, and play games or party together.

## Features

- 🎨 **Modern UI/UX** - Beautiful gradient designs and glassmorphism effects
- ✨ **Animations** - Smooth Framer Motion animations throughout
- 🎭 **Shaders** - Three.js shader effects in the background
- 📱 **Responsive** - Fully responsive design for all devices
- 🖼️ **Images** - High-quality images from Unsplash
- 🎮 **Gaming Theme** - Focused on connecting strangers through games and parties

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Three.js** - 3D graphics and shaders
- **React Three Fiber** - React renderer for Three.js
- **Lucide React** - Icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main landing page
│   └── globals.css      # Global styles
├── components/
│   ├── Hero.tsx         # Hero section
│   ├── Features.tsx     # Features section
│   ├── Games.tsx        # Games showcase
│   ├── Social.tsx       # Social feed
│   ├── CTA.tsx          # Call to action
│   └── ShaderBackground.tsx # Three.js shader background
└── package.json
```

## Sections

1. **Hero** - Main landing section with animated title and floating images
2. **Features** - Key platform features with icons
3. **Games** - Showcase of available games
4. **Social** - Community feed preview
5. **CTA** - Final call to action with stats

## Customization

- Modify colors in `tailwind.config.js`
- Update shader colors in `components/ShaderBackground.tsx`
- Change images by updating the Unsplash URLs
- Adjust animations in component files

## License

MIT

