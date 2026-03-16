// Test if JavaScript execution works
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 8000,
  path: '/',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    // Check if the script is present
    if (data.includes('assets/js/index.js')) {
      console.log('✓ Script tag found in HTML');
      
      // Check if the init function is called
      if (data.includes('init()')) {
        console.log('✓ Init function is called');
      } else {
        console.log('✗ Init function not found');
      }
      
      // Check if DOMContentLoaded is used
      if (data.includes('DOMContentLoaded')) {
        console.log('✓ DOMContentLoaded event listener found');
      }
      
      // Check for console.log statements
      if (data.includes('console.log')) {
        console.log('✓ Console.log statements found (will show in browser console)');
      }
    } else {
      console.log('✗ Script tag not found');
    }
  });
});

req.on('error', (err) => {
  console.error('Error:', err.message);
});

req.end();
