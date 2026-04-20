# Travel SaaS Portfolio - Case Studies

Visual documentation of 4 major case studies from building the FastTrack Application — a B2C SaaS for travelers to skip airport security lines through automated booking and payment flows.

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/travel-saas-portfolio
cd travel-saas-portfolio
npm install
```

### 2. Development
```bash
npm run dev
```
Visit `http://localhost:5173` in your browser.

### 3. Deploy to GitHub Pages

#### First time setup:
```bash
# Update vite.config.js and package.json with your GitHub username:
# "homepage": "https://YOUR_USERNAME.github.io/fasttrack-portfolio"
# base: '/fasttrack-portfolio/'

git remote add origin https://github.com/YOUR_USERNAME/fasttrack-portfolio.git
```

#### Deploy:
```bash
npm run deploy
```

Your site will be live at: `https://YOUR_USERNAME.github.io/fasttrack-portfolio`

## 📁 Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx              # Main app component
├── index.css            # Global styles + Tailwind
└── components/
    ├── Hero.jsx         # Hero section
    ├── CaseStudy.jsx    # Case study template
    └── CTA.jsx          # Call-to-action section
```

## ✏️ Customize

### Update Case Studies
Edit `src/App.jsx` - the `cases` array contains all case study data.

### Change Colors
Edit `tailwind.config.js` to update the color palette:
```js
colors: {
  primary: '#6DD5ED',    // Main color
  secondary: '#2C8F8F',  // Secondary
  accent: '#15C784',     // Accent
}
```

### Add Your Links
Update `src/components/CTA.jsx` with your GitHub and LinkedIn URLs.

### Add Screenshots
Replace placeholder divs with actual images:
```jsx
<img src="/case-1-before.png" alt="Before state" className="w-full rounded-lg" />
```

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **gh-pages** - GitHub Pages deployment

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## 🎨 Design Notes

- Responsive design (works on mobile, tablet, desktop)
- 4 case studies with Problem → Solution → Results flow
- Metrics showcase with accent colors
- Modern gradient backgrounds

## 📄 License

Feel free to use this template as you like!

---

**Need help?** Check out the Vite docs or Tailwind docs.
