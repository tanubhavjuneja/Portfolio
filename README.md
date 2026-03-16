# Portfolio Website

A dark-themed portfolio website showcasing Tanubhav Juneja's projects, built with TypeScript and modern web technologies.

## Features

- **Dark Hacker Theme**: Cyberpunk-inspired design with neon accents
- **TypeScript**: Fully typed project data and logic
- **Individual Project Pages**: Detailed pages for each major project
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Project Showcase**: Grid layout with technology tags and links

## Projects Featured

1. **Beam Browser** - Modern browser built with Electron and TypeScript
2. **FreeKhana** - Comprehensive cybersecurity suite with SIEM tools
3. **File Shredder** - Secure file deletion tool for Windows and Android
4. **Bug Bingo** - Gamified bug tracking application
5. **Tic-Tac-Toe** - Web-based game with 3x3 and 5x5 modes
6. **Music Player** - Feature-rich Python music player with VLC backend

## Technology Stack

- **Frontend**: HTML5, CSS3, TypeScript
- **Build Tools**: TypeScript compiler
- **Fonts**: JetBrains Mono, Inter
- **Icons**: Font Awesome

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Compile TypeScript:
   ```bash
   npm run build
   ```

3. Serve locally (using Python):
   ```bash
   python -m http.server 8000
   ```

4. Open browser to `http://localhost:8000`

## Project Structure

```
Portfolio/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── index.js (compiled from TypeScript)
│   └── images/
├── pages/
│   ├── beam.html
│   ├── freekhana.html
│   ├── file-shredder.html
│   ├── bug-bingo.html
│   ├── tic-tac-toe.html
│   └── music-player.html
├── src/
│   └── index.ts
├── index.html
├── package.json
└── tsconfig.json
```

## Design Philosophy

- **Minimalist**: Clean interface with focus on content
- **Accessible**: Proper contrast ratios and semantic HTML
- **Performant**: Optimized CSS and compiled JavaScript
- **Maintainable**: TypeScript for type safety and better developer experience

## License

© 2024 Tanubhav Juneja. All rights reserved.
