const http = require('http');

// Make a request to the local server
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
    // Check if the projects-grid div exists
    if (data.includes('id="projects-grid"')) {
      console.log('✓ projects-grid div found in HTML');
      
      // Check if JavaScript is loaded
      if (data.includes('assets/js/index.js')) {
        console.log('✓ JavaScript file is referenced');
        
        // Check if the script tag is before closing body tag
        const bodyCloseIndex = data.indexOf('</body>');
        const scriptIndex = data.indexOf('assets/js/index.js');
        
        if (scriptIndex > 0 && scriptIndex < bodyCloseIndex) {
          console.log('✓ Script is placed before closing body tag');
        } else {
          console.log('✗ Script placement issue');
        }
      } else {
        console.log('✗ JavaScript file not referenced');
      }
    } else {
      console.log('✗ projects-grid div not found');
    }
  });
});

req.on('error', (err) => {
  console.error('Error:', err.message);
});

req.end();
