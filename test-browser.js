// Simulate browser environment more accurately
const vm = require('vm');
const fs = require('fs');

// Create a sandbox with browser-like globals
const sandbox = {
    console: console,
    document: {
        readyState: 'complete',
        getElementById: function(id) {
            console.log('getElementById called with:', id);
            if (id === 'projects-grid') {
                return {
                    innerHTML: '',
                    children: [],
                    appendChild: function(child) {
                        console.log('appendChild called');
                        this.children.push(child);
                    }
                };
            }
            if (id === 'project-modal') {
                return { classList: { add: function() {}, remove: function() {} } };
            }
            return null;
        },
        addEventListener: function(event, callback) {
            console.log('addEventListener called with event:', event);
            // Simulate DOMContentLoaded
            if (event === 'DOMContentLoaded') {
                setTimeout(callback, 0);
            }
        },
        querySelector: function(selector) {
            console.log('querySelector called with:', selector);
            return null;
        },
        querySelectorAll: function(selector) {
            console.log('querySelectorAll called with:', selector);
            return [];
        }
    },
    window: {},
    setTimeout: setTimeout,
    encodeURIComponent: encodeURIComponent
};

// Load the JavaScript file
const jsCode = fs.readFileSync('assets/js/index.js', 'utf8');

try {
    // Execute the JavaScript in the sandbox
    vm.createContext(sandbox);
    vm.runInContext(jsCode, sandbox);
    
    console.log('\nScript executed successfully!');
    
    // Check if Portfolio object was created
    if (sandbox.window.Portfolio) {
        console.log('✓ Portfolio object created on window');
        console.log('  Projects count:', sandbox.window.Portfolio.projects.length);
    } else {
        console.log('✗ Portfolio object not found on window');
    }
} catch (error) {
    console.error('Error executing script:', error.message);
}
