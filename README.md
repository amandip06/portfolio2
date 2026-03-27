# 🚀 AMANDIP SINGH — Personal Portfolio Website

A **futuristic, cyberpunk-inspired** personal portfolio built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies beyond Google Fonts.

---

## 🌐 Live Preview

Open `index.html` in any modern browser. For full functionality (JSON fetch), serve via a local server:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then visit: `http://localhost:8080`

---

## 📁 File Structure

```
portfolio/
│── index.html              # Main HTML — all sections
│── style.css               # Full styles — glassmorphism, animations, responsive
│── script.js               # All interactivity — cursor, loader, particles, etc.
│── data.json               # Portfolio content (skills, projects, socials...)
│── assets/
│   ├── profile-placeholder.png     # Replace with your photo (recommended: 400x400)
│   ├── project1-placeholder.jpg    # Replace with project screenshots
│   ├── project2-placeholder.jpg
│   └── project3-placeholder.jpg
└── README.md
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎬 Loading Screen | Animated progress bar with status messages |
| 🖱️ Custom Cursor | Glowing dot + outer ring with hover & click effects |
| 🌟 Hero Section | Particle canvas, typing effect, glitch name hover, profile rings |
| 👤 About Section | Terminal-style code card, floating tech badges |
| 🎓 Education | Animated timeline with entrance effects |
| 🛠️ Skills | Filterable cards with animated progress bars |
| 💼 Projects | Tilt-on-hover cards with tech tags, dynamically rendered |
| 🏆 Achievements | Staggered animated cards |
| 🎯 Interests | Hover-lift cards with bottom accent line |
| 📬 Contact | Floating-label form with full JS validation |
| 📱 Responsive | Mobile menu, fluid grids, adaptive typography |
| ⬆️ Back to Top | Animated floating button |
| 📄 CV Download | Client-side file generation |

---

## 🎨 Design System

| Variable | Value |
|---|---|
| Primary | `#00d4ff` (Neon Cyan) |
| Secondary | `#7c3aed` (Electric Violet) |
| Accent | `#f0abfc` (Soft Magenta) |
| Neon | `#39ff14` (Matrix Green) |
| Background | `#030712` (Deep Space) |
| Font Display | Orbitron |
| Font Body | Rajdhani |
| Font Mono | Share Tech Mono |

---

## 🛠️ Customization

### 1. Update your info
Edit `data.json` — all name, skills, projects, socials, contact details are stored there and rendered dynamically.

### 2. Add your profile photo
Replace `assets/profile-placeholder.png` with your photo. The site auto-falls back to initials "AS" if the image fails.

### 3. Add project screenshots
Replace `assets/project1-placeholder.jpg`, `project2-placeholder.jpg`, `project3-placeholder.jpg`.

### 4. Add more projects
In `data.json`, add entries to the `"projects"` array:
```json
{
  "id": 4,
  "title": "My New Project",
  "description": "Description here.",
  "image": "assets/project4.jpg",
  "tech": ["React", "Node.js"],
  "demo": "https://...",
  "github": "https://github.com/..."
}
```

### 5. Connect the contact form
The form currently simulates submission. To send real emails, integrate with [Formspree](https://formspree.io), [EmailJS](https://emailjs.com), or your own backend.

---

## 📦 Dependencies

Zero npm packages. External resources:
- **Google Fonts** — Orbitron, Rajdhani, Share Tech Mono (loaded via CDN)

---

## 👤 Author

**AMANDIP SINGH**  
B.Sc. (Hons) Computer Science & Artificial Intelligence  
Central University of Andhra Pradesh

---

## 📄 License

This project is personal. Feel free to use it as a template and customize for your own portfolio.
