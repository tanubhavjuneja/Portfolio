// Simple test to check if projects would render
const projects = [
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
    }
];

// Simulate the renderProjects function
const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
const html = sortedProjects.map(project => `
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

console.log('Generated HTML:');
console.log(html);
console.log('\nHTML length:', html.length);
