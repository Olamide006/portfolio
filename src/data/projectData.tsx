import type { Project } from '../types'
import wristwatch from '../assets/wristwatch.png'
  import realEstateImg from '../assets/real-estate.png'; 

export const projectsData: Project[] = [
  {
  id: 'wristwatch-catalog',
  title: 'Wristwatch Product Catalog',
  description:
    'Responsive wristwatch catalog with dynamic product detail pages',
  longDescription:
    'A responsive wristwatch catalog built with React, TypeScript, Tailwind CSS, and React Router. Products are rendered from a local JSON file of mock data, and each card links to a dynamic route, so one details page shows the right product based on its ID.',
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'React Router'],
  category: 'web-app', 
  github: 'https://github.com/Olamide006/Wristwatch-catalog', 
  demo: 'https://wristwatch-catalog.vercel.app/',
  features: [
    'Dynamic routing: one details page displays any product based on the ID in the URL',
    'Product cards rendered from a JSON data source using .map()',
    'Responsive grid: 2 columns on mobile, 4 on large screens',
    'Stock quantity shown on each product card',
  ],
  image: wristwatch
},
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'Full-featured online store with cart management, checkout flow, and order tracking',
    longDescription:
      'Modern e-commerce solution with seamless shopping experience, featuring product filtering, cart persistence, and secure checkout process. Built with TypeScript for type safety and maintainability. This project showcases my understanding of complex user flows, state management, and creating intuitive shopping experiences.',
    technologies: ['React', 'TypeScript', 'Context API', 'Tailwind CSS', 'Local Storage API'],
    category: 'e-commerce',
    github: 'https://github.com/yourusername/ecommerce-platform',
    demo: 'https://demo.ecommerce-platform.com',
    features: [
      'Product catalog with advanced filtering, sorting, and search functionality',
      'Shopping cart with persistent storage using Local Storage',
      'Multi-step checkout process with comprehensive form validation',
      'Order history and tracking system',
      'Product reviews and ratings system',
      'Wishlist functionality',
      'Responsive design with mobile-first approach',
      'Optimistic UI updates for better user experience',
    ],
  },


{
  id: 'real-estate-app',
  title: 'Real Estate Listings App',
  description:
    'Responsive property listings app with search filters and dynamic property detail pages',
  longDescription:
    'A responsive real estate listings app built with React, TypeScript, Tailwind CSS, and React Router. Properties are rendered from a local JSON file of mock data and can be filtered by keyword, location, and amenities. Each listing links to a dynamic route, so one details page shows the right property based on its ID.',
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'shadcn/ui', 'Vite'],
  category: 'web-app', 
  image: realEstateImg,
  github: '', 
  demo: 'https://real-estate-kappa-one-74.vercel.app/',
  features: [
    'Listings page with property cards rendered from a JSON data source',
    'Filtering by keyword, location, and amenities through URL search parameters',
    'Dynamic routing: one details page displays any property based on the ID in the URL',
    'Property details with an image gallery, bedrooms, bathrooms, size, and amenity tags',
    'Buy Now modal on each property',
    'Responsive layout for mobile, tablet, and desktop',
    'Deployed on Vercel with a rewrite rule so direct links to property pages work',
  ],
}
]