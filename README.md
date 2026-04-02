# TTI Website — React + Vite

A fully responsive institutional website for the Technical Training Institute,
built with React 18 and Vite. Wired to the Django REST Framework backend via
`src/api.js`.

## Project Structure

```
tti-website/
├── index.html
├── package.json
├── vite.config.js
├── .env.example          ← copy to .env and set VITE_API_URL
└── src/
    ├── main.jsx          # App entry point
    ├── App.jsx           # Root component
    ├── api.js            # All API hooks & fetch utilities
    ├── styles.css        # Global styles & CSS variables
    └── components/
        ├── Navbar.jsx    # Sticky nav with mobile hamburger
        ├── Hero.jsx      # Hero banner with stats bar
        ├── About.jsx     # About / Mission / Vision / Values
        ├── Courses.jsx   # Live course cards from /api/courses/
        ├── Admissions.jsx# Steps + requirements
        ├── News.jsx      # Live news from /api/news/
        ├── Gallery.jsx   # Live images from /api/gallery/
        ├── Contact.jsx   # Enquiry form → POST /api/enquiries/
        └── Footer.jsx    # Links, social, copyright
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Django backend running (see tti_backend project)

### Install & Run

```bash
# 1. Copy and configure environment
cp .env.example .env
# Edit .env and set VITE_API_URL=http://localhost:8000

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

The dev server runs at http://localhost:5173

## API Integration (`src/api.js`)

| Hook / Function   | Calls                    | Used in        |
|-------------------|--------------------------|----------------|
| `useCourses()`    | GET /api/courses/        | Courses.jsx    |
| `useNews()`       | GET /api/news/           | News.jsx       |
| `useGallery()`    | GET /api/gallery/        | Gallery.jsx    |
| `submitEnquiry()` | POST /api/enquiries/     | Contact.jsx    |

All hooks return `{ data, loading, error }`. Loading skeletons are shown
while fetching, and error banners appear if the API is unreachable.

## Customisation

- **Colours** — edit CSS variables in `src/styles.css` (`:root` block)
- **Static content** — Hero, About, Admissions, and Footer data is still
  hardcoded in each component for speed. Move to the Django admin if needed.
- **Gallery images** — upload real photos via the Django admin panel;
  they will appear automatically. Emoji placeholders show when no images exist.

## Deployment

| Layer    | Recommended service     |
|----------|-------------------------|
| Frontend | Vercel (auto-deploy from GitHub) |
| Backend  | Render or Railway       |
| Database | Render Postgres         |

Set `VITE_API_URL` to your production backend URL in Vercel's environment
variable settings before deploying.
