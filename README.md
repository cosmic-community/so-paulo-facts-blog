# São Paulo Facts Blog

![App Preview](https://imgix.cosmicjs.com/e72b8960-ce24-11f0-92bd-670eb9786ad4-photo-1483729558449-99ef09a8c325-1764531828306.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive blog platform built with Next.js 16 and Cosmic CMS, featuring content about São Paulo, technology, travel, and lifestyle topics.

## Features

- 📝 Dynamic blog post display with markdown content rendering
- 👥 Author profiles with social media links
- 🏷️ Category-based content filtering
- 🎨 Modern, responsive design with Tailwind CSS
- 🖼️ Optimized image loading with imgix
- 🔍 SEO-friendly with proper metadata
- ⚡ Built with Next.js 16 App Router for optimal performance
- 🎯 Server-side rendering for fast initial page loads

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=692c9e17c5646c2bd110eabe&clone_repository=692c9f3ec5646c2bd110eae2)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a blog with posts, authors, and categories How Big Is Sao Paulo? | Facts About Sao Paulo"

### Code Generation Prompt

> "Based on the content model I created for 'Create a content model for a blog with posts, authors, and categories How Big Is Sao Paulo? | Facts About Sao Paulo', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic CMS** - Headless CMS for content management
- **React Markdown** - Markdown content rendering
- **Imgix** - Image optimization and delivery

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your blog content

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
```

4. Run the development server:

```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching All Posts

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Post

```typescript
const { object: post } = await cosmic.objects
  .findOne({
    type: 'posts',
    slug: 'post-slug'
  })
  .depth(1)
```

### Fetching Posts by Category

```typescript
const { objects: posts } = await cosmic.objects
  .find({
    type: 'posts',
    'metadata.categories': categoryId
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses the Cosmic SDK to fetch content from your bucket. The content model includes:

- **Posts**: Blog articles with title, content (markdown), excerpt, featured image, author, and categories
- **Authors**: Author profiles with name, bio, photo, email, and social links
- **Categories**: Content categories with name and description

All content is managed through the Cosmic dashboard at [https://www.cosmicjs.com](https://www.cosmicjs.com).

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
4. Deploy!

### Other Platforms

This Next.js application can be deployed to any platform that supports Node.js:

- Netlify
- AWS Amplify
- Railway
- Render

Make sure to set the environment variables in your deployment platform's settings.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Cosmic Documentation](https://www.cosmicjs.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

<!-- README_END -->