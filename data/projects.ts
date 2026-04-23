// Project data powers the listing page and the dynamic detail pages.
import type { Project } from "@/types";

export const projectCategories = ["All", "React", "UI/UX", "Personal", "SaaS"] as const;

export const projects: Project[] = [
  {
    slug: "safezone-ecommerce",
    title: "SafeZone E-Commerce",
    summary:
      "A React-based PPE storefront focused on category browsing, product details, and a persistent cart flow for safety equipment shopping.",
    description:
      "SafeZone PPE Store is a frontend e-commerce project for browsing personal protective equipment, exploring product categories, reviewing product details, and managing cart state without a backend. The app uses client-side routing and local storage to keep the shopping flow simple and continuous across page reloads.",
    role: "Frontend Developer",
    featured: true,
    year: "2025",
    duration: "1 week",
    category: "React",
    accent: "from-indigo-500/40 via-violet-500/25 to-fuchsia-500/20",
    stack: ["React", "React Router", "CSS", "Local Storage", "Create React App"],
    metrics: [
      { label: "Deployment", value: "Vercel" },
      { label: "Cart State", value: "Local Storage" },
      { label: "Routing", value: "React Router" },
    ],
    keyFeatures: [
      "Browse PPE products through category-based product sections",
      "Open dedicated product detail pages with image, description, price, and quantity selection",
      "Add products to the cart, update quantities, and remove items as needed",
      "Access login and register screens alongside the main storefront flow",
    ],
    challenges: [
      "Keeping the shopping flow smooth in a frontend-only build without a real backend.",
      "Preserving cart data between sessions while keeping state management simple and maintainable.",
    ],
    solutions: [
      "Used React Router to separate browsing, product details, cart, login, and register experiences into clear client-side routes.",
      "Stored cart data in local storage so selected products remain available after refresh or browser restart.",
    ],
    screenshots: [
      {
        title: "Storefront Home",
        caption: "Landing experience introducing the PPE catalog and guiding users into product exploration.",
      },
      {
        title: "Product Details",
        caption: "Focused product page with pricing, quantity controls, and add-to-cart interaction.",
      },
      {
        title: "Cart Flow",
        caption: "Client-side cart management with editable quantities and persistent local storage state.",
      },
    ],
    liveDemo: "https://safezone-e-commerce.vercel.app/",
    github: "https://github.com/Youssef-Nader/assessment-youssef-nader",
  },
  {
    slug: "check-health-platform",
    title: "Check Health Platform",
    summary:
      "A multi-page medical website that connects patients and doctors through browsing, profile, and chat-oriented flows built with core web technologies.",
    description:
      "Check Health is a static healthcare website built with HTML, CSS, JavaScript, and supporting assets. It focuses on making doctor discovery and patient communication more accessible through multiple linked pages, dedicated chat screens, and a straightforward browsing experience that works well as a frontend prototype.",
    role: "Frontend Developer",
    featured: true,
    year: "2025",
    duration: "4 weeks",
    category: "UI/UX",
    accent: "from-cyan-500/30 via-indigo-500/20 to-violet-500/20",
    stack: ["HTML", "CSS", "JavaScript", "Python", "GitHub Pages"],
    metrics: [
      { label: "Deployment", value: "GitHub Pages" },
      { label: "Architecture", value: "Multi-page" },
      { label: "Primary Stack", value: "HTML/CSS/JS" },
    ],
    keyFeatures: [
      "Multi-page healthcare browsing flow for patients and doctors",
      "Dedicated doctor and patient chat pages for communication scenarios",
      "Structured landing and internal pages supported by reusable assets and styling files",
      "Frontend prototype designed for access regardless of user location or schedule",
    ],
    challenges: [
      "Organizing several healthcare-related pages while keeping navigation understandable for different user roles.",
      "Building trust and clarity in a medical interface using only frontend technologies and static hosting.",
    ],
    solutions: [
      "Split the experience into dedicated HTML pages for distinct user journeys such as browsing and chat interactions.",
      "Used custom CSS, imagery, icons, and JavaScript interactions to make the prototype feel more complete on static hosting.",
    ],
    screenshots: [
      {
        title: "Medical Landing",
        caption: "Entry point that introduces the healthcare experience and routes users into the platform.",
      },
      {
        title: "Doctor Chat",
        caption: "Conversation-oriented screen designed around doctor-side communication tasks.",
      },
      {
        title: "Patient Chat",
        caption: "Companion messaging flow for patient-side communication and follow-up interactions.",
      },
    ],
    liveDemo: "https://youssef-nader.github.io/Check-Health-/",
    github: "https://github.com/Youssef-Nader/Check-Health-",
  },
  {
    slug: "to-do-task-manager",
    title: "To-Do Task Manager",
    summary:
      "A React task manager for creating, editing, deleting, and filtering daily tasks with shared state through Context API.",
    description:
      "This to-do app is a lightweight productivity project built with React, React Router, and Context API. It focuses on practical daily task management with separate views for all, completed, and incomplete tasks, while using Material UI for interface elements and icons.",
    role: "Frontend Developer",
    featured: false,
    year: "2025",
    duration: "1 week",
    category: "Personal",
    accent: "from-amber-500/25 via-orange-500/15 to-indigo-500/20",
    stack: ["React", "React Router", "Context API", "Material UI", "Emotion"],
    metrics: [
      { label: "Deployment", value: "Vercel" },
      { label: "State Model", value: "Context API" },
      { label: "UI Library", value: "MUI" },
    ],
    keyFeatures: [
      "Add new tasks and keep the main workflow centered on day-to-day task capture",
      "Edit existing tasks and delete items directly from the task management flow",
      "Mark tasks as completed and switch between all, completed, and incomplete views",
      "Use shared task state through Context API across routed screens",
    ],
    challenges: [
      "Keeping task state synchronized across multiple filtered views without introducing unnecessary complexity.",
      "Building a simple productivity interface that remains clear while supporting edit and status-change actions.",
    ],
    solutions: [
      "Centralized task management in a dedicated context so routed views can consume the same source of truth.",
      "Combined React Router with focused components for all, complete, incomplete, and edit screens to keep the logic separated.",
    ],
    screenshots: [
      {
        title: "Task Dashboard",
        caption: "Primary task list view for capturing and scanning daily work items.",
      },
      {
        title: "Filtered Views",
        caption: "Separated completed and incomplete routes for faster task review.",
      },
      {
        title: "Task Editing",
        caption: "Dedicated edit flow for updating task content without disrupting the main list.",
      },
    ],
    liveDemo: "https://to-do-app-list-swart.vercel.app/",
    github: "https://github.com/Youssef-Nader/To-Do-App-List",
  },
];
