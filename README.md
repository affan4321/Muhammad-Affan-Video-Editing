# Muhammad Affan - Adobe Portfolio Shelf Website

A modern, data-driven portfolio website for showcasing Adobe Creative projects through an interactive digital shelf experience.

## Features

- **Dynamic Project Management**: Projects are automatically discovered and displayed without code changes
- **Interactive Project Shelf**: Browse projects with hover effects and smooth animations
- **Search & Filtering**: Filter by category, tags, or search by keywords
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **SEO Optimized**: Dynamic metadata generation for better search engine visibility
- **Performance**: Lazy-loaded images and videos with CDN delivery
- **Cloudflare R2 Integration**: Assets served through high-performance CDN

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling with custom brand theme
- **Cloudflare R2** - Asset storage and CDN delivery

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── projects/[slug]/   # Dynamic project pages
├── components/            # Reusable React components
│   ├── Hero.tsx
│   ├── ProjectShelf.tsx
│   ├── AboutSection.tsx
│   └── ContactSection.tsx
├── lib/                  # Utility functions
│   └── projects.ts       # Project fetching and filtering
├── types/                # TypeScript type definitions
│   └── project.ts       # Project interface
└── projects/            # Project metadata (for local development)
    └── index.json       # Project index
```

## Adding New Projects

### Option 1: Cloudflare R2 (Production)

1. Create a new folder in your Cloudflare R2 bucket:
   ```
   projects/your-project-slug/
   ```

2. Add your assets:
   ```
   projects/your-project-slug/
   ├── project.json
   ├── cover.webp
   ├── thumbnail.webp
   ├── gallery/
   │   ├── 01.webp
   │   ├── 02.webp
   │   └── ...
   └── videos/
       ├── preview.mp4
       └── showcase.mp4
   ```

3. Create `project.json` with project metadata:
   ```json
   {
     "title": "Your Project Title",
     "slug": "your-project-slug",
     "category": "Video Editing",
     "tags": ["tag1", "tag2"],
     "year": 2024,
     "description": "Project description",
     "brief": "Creative brief",
     "process": ["Step 1", "Step 2"],
     "deliverables": ["Deliverable 1"],
     "featured": true,
     "cover": "cover.webp",
     "thumbnail": "thumbnail.webp",
     "gallery": ["01.webp", "02.webp"],
     "videos": {
       "preview": "preview.mp4",
       "showcase": "showcase.mp4"
     },
     "relatedProjects": ["other-project-slug"]
   }
   ```

4. Update the `index.json` in the root of the projects folder to include your new project.

### Option 2: Local Development

For local development, you can add projects directly to the `projects/index.json` file in this repository.

## Project Categories

- Video Editing
- Motion Graphics
- Branding
- Posters
- Social Media
- UI/UX
- Other Creative Work

## Asset URL Structure

Assets are served through Cloudflare R2 at `https://videoassets.smaffan.com`:

```
https://videoassets.smaffan.com/projects/{slug}/{asset}
```

Examples:
- Cover image: `https://videoassets.smaffan.com/projects/nike-campaign/cover.webp`
- Gallery image: `https://videoassets.smaffan.com/projects/nike-campaign/gallery/01.webp`
- Video: `https://videoassets.smaffan.com/projects/nike-campaign/videos/showcase.mp4`

## Customization

### Brand Colors

The brand colors are defined in `tailwind.config.ts`:

```typescript
colors: {
  brand: {
    green: '#00C853',  // Primary green from logo
    dark: '#000000',    // Black from logo
    light: '#FFFFFF',   // White from logo
  }
}
```

### Contact Information

Update contact details in `components/ContactSection.tsx` to match your information.

### About Section

Modify the content in `components/AboutSection.tsx` to personalize your about section.

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

This Next.js application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Railway
- Render

## Performance Optimization

- Images are automatically optimized by Next.js Image component
- Videos are lazy-loaded
- Static generation for project pages
- CDN delivery through Cloudflare R2
- CSS purging for minimal bundle size

## SEO

The application includes:
- Dynamic metadata generation
- Open Graph tags for social sharing
- Semantic HTML structure
- Accessible components

## License

ISC

## Contact

For questions or support, reach out through the contact form on the website or email at contact@smaffan.com
