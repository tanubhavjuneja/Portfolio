// Simulate browser environment for testing
global.document = {
    readyState: 'complete',
    getElementById: function(id) {
        console.log('getElementById called with:', id);
        if (id === 'projects-grid') {
            return {
                innerHTML: '',
                appendChild: function(child) {
                    console.log('appendChild called');
                }
            };
        }
        return null;
    },
    addEventListener: function(event, callback) {
        console.log('addEventListener called with event:', event);
    }
};

global.window = {};

// Now test the logic
const projects = [
    {
        id: 'test',
        title: 'Test Project',
        description: 'Test description',
        tech: ['Test'],
        page: 'test.html',
        order: 1
    }
];

const projectsGrid = document.getElementById('projects-grid');
console.log('projectsGrid:', projectsGrid);

function renderProjects() {
    console.log('renderProjects called');
    if (!projectsGrid) {
        console.log('projectsGrid not found!');
        return;
    }
    console.log('projectsGrid found, rendering...');
    const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
    console.log('Sorted projects:', sortedProjects);
}

renderProjects();
