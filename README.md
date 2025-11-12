# Personal Portfolio Website

A modern, responsive personal portfolio website built with React, HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Scrolling Navigation**: Elegant navigation with smooth scroll behavior
- **Interactive Contact Form**: Form validation with React hooks (useState)
- **Reusable Components**: Modular React components (Header, SkillsList)
- **Modern UI**: Clean and professional design with CSS animations

## Technologies Used

- React 18
- HTML5
- CSS3
- JavaScript (ES6+)
- Vite (Build Tool)

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with smooth scrolling
│   │   ├── Header.css
│   │   ├── About.jsx           # About section
│   │   ├── About.css
│   │   ├── SkillsList.jsx      # Reusable skills list component
│   │   ├── SkillsList.css
│   │   ├── Contact.jsx         # Contact form with validation
│   │   └── Contact.css
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Main app styles
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
└── package.json
```

## Components

### Header
- Fixed navigation bar
- Smooth scrolling to sections
- Responsive mobile menu

### SkillsList
- Reusable component for displaying skills
- Grid layout with hover effects
- Responsive design

### Contact Form
- Form validation (name, email, message)
- Uses React useState hook
- Real-time error messages
- Success notification

## Customization

You can easily customize the portfolio by:
- Updating skills in `src/App.jsx`
- Modifying the about section in `src/components/About.jsx`
- Changing colors and styles in the CSS files
- Adding more sections or components

## License

ISC

