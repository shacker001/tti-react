# TTI Website — React + Vite

A fully responsive institutional website for the Technical Training Institute, built with React 18 and Vite.

## Project Structure

```
tti-website/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # App entry point
    ├── App.jsx           # Root component
    ├── styles.css        # Global styles & CSS variables
    └── components/
        ├── Navbar.jsx    # Sticky nav with mobile hamburger
        ├── Hero.jsx      # Hero banner with stats bar
        ├── About.jsx     # About / Mission / Vision / Values
        ├── Courses.jsx   # 6 programme cards
        ├── Admissions.jsx# Steps + requirements
        ├── News.jsx      # Featured story + news list
        ├── Gallery.jsx   # Campus photo grid
        ├── Contact.jsx   # Contact info + enquiry form
        └── Footer.jsx    # Links, social, copyright
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at http://localhost:5173

## Customisation

- **Colours** — edit CSS variables in `src/styles.css` (`:root` block)
- **Content** — each section's data is defined as a constant array at the top of its component file
- **Contact form** — wire up `handleSubmit` in `Contact.jsx` to your backend or a service like Formspree / EmailJS
- **Images** — replace emoji placeholders in `Gallery.jsx` with `<img>` tags pointing to real photos
