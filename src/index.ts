// Portfolio Website TypeScript Logic
// Author: Tanubhav Juneja

interface Project {
    id: string;
    title: string;
    description: string;
    tech: string[];
    github: string;
    live?: string;
    image: string;
    order: number;
    page: string;
}

// Project Data
const projects: Project[] = [
    {
        id: 'beam-browser',
        title: 'Beam Browser',
        description: 'A modern browser built with Electron and TypeScript, featuring tab management, privacy controls, and custom styling.',
        tech: ['TypeScript', 'Electron', 'Vite', 'CSS'],
        github: 'https://github.com/tanubhavjuneja/Beam',
        live: 'https://beam-browser.pages.dev',
        image: 'beam-browser.png',
        order: 1,
        page: 'pages/beam.html'
    },
    {
        id: 'freekhana',
        title: 'FreeKhana',
        description: 'A comprehensive cybersecurity suite featuring SIEM tools, ML-based attack detection, and security analysis.',
        tech: ['Python', 'TypeScript', 'HTML', 'CSS'],
        github: 'https://github.com/tanubhavjuneja/FreeKhana',
        image: 'freekhana.png',
        order: 2,
        page: 'pages/freekhana.html'
    },
    {
        id: 'file-shredder',
        title: 'File Shredder',
        description: 'A secure file deletion tool for Windows and Android with AES encryption and multi-pass overwriting.',
        tech: ['Python', 'PyQt6', 'JavaScript'],
        github: 'https://github.com/tanubhavjuneja/file-shredder',
        live: 'https://file-shredder.vercel.app',
        image: 'file-shredder.png',
        order: 3,
        page: 'pages/file-shredder.html'
    },
    {
        id: 'bug-bingo',
        title: 'Bug Bingo',
        description: 'A full-stack bug tracking and gamification application for software development teams.',
        tech: ['Python', 'JavaScript', 'CSS'],
        github: 'https://github.com/tanubhavjuneja/Bug-Bingo',
        live: 'https://bug-bingo.vercel.app',
        image: 'bug-bingo.png',
        order: 4,
        page: 'pages/bug-bingo.html'
    },
    {
        id: 'tic-tac-toe',
        title: 'Tic-Tac-Toe',
        description: 'A web-based Tic-Tac-Toe game with two modes: classic 3x3 and challenging 5x5 grid.',
        tech: ['Python', 'Flask', 'HTML'],
        github: 'https://github.com/tanubhavjuneja/Tic-tac-toe',
        live: 'https://tic-tac-toe-mec6.onrender.com',
        image: 'tic-tac-toe.png',
        order: 5,
        page: 'pages/tic-tac-toe.html'
    },
    {
        id: 'music-player',
        title: 'Music Player',
        description: 'A feature-rich Python music player with VLC backend, equalizer, and playlist management.',
        tech: ['Python', 'VLC', 'Tkinter'],
        github: 'https://github.com/tanubhavjuneja/Music-Player',
        image: 'music-player.png',
        order: 6,
        page: 'pages/music-player.html'
    }
];

// DOM Elements
let projectsGrid: HTMLElement | null = null;

// Initialize the portfolio
function init(): void {
    console.log('Portfolio init called');
    projectsGrid = document.getElementById('projects-grid');
    console.log('projectsGrid element:', projectsGrid);
    console.log('Projects count:', projects.length);
    renderProjects();
    setupEventListeners();
    setupSmoothScrolling();
}

// Render projects in the grid
function renderProjects(): void {
    console.log('renderProjects called');
    if (!projectsGrid) {
        console.log('projectsGrid not found!');
        projectsGrid = document.getElementById('projects-grid');
        if (!projectsGrid) {
            console.log('Still not found after retry!');
            return;
        }
    }
    console.log('projectsGrid found, rendering...');

    // Sort projects by order
    const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

    projectsGrid.innerHTML = sortedProjects.map(project => `
        <a href="${project.page}" class="project-card-link">
            <article class="project-card" data-id="${project.id}">
                <div class="project-image">
                    <img src="assets/images/${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(project.title)}'">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <span class="btn btn-primary">
                            <i class="fas fa-arrow-right"></i> View Details
                        </span>
                    </div>
                </div>
            </article>
        </a>
    `).join('');
}

// Setup event listeners
function setupEventListeners(): void {
    // Project card click is now handled by the link itself
    // No modal functionality needed
}



// Setup smooth scrolling for navigation
function setupSmoothScrolling(): void {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (this: HTMLAnchorElement, e: Event) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Mobile menu toggle
function toggleMobileMenu(): void {
    const nav = document.querySelector('.nav-links') as HTMLElement;
    if (nav) {
        nav.classList.toggle('active');
    }
}

// Initialize when DOM is loaded
if (typeof document !== 'undefined') {
    console.log('Document readyState:', document.readyState);
    if (document.readyState === 'loading') {
        console.log('DOM still loading, adding event listener');
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM is already loaded, run init immediately
        console.log('DOM already loaded, running init immediately');
        init();
    }
}

// Make available globally for non-module usage
if (typeof window !== 'undefined') {
    (window as any).Portfolio = { projects, init };
}
