const https = require('https');

const GITHUB_TOKEN = 'YOUR_GITHUB_TOKEN';
const REPO_NAME = 'lanzarote-restaurant-campaign';
const DESCRIPTION = 'Lanzarote Restaurant Campaign - Web Redesign Sales Pipeline';

const data = JSON.stringify({
  name: REPO_NAME,
  description: DESCRIPTION,
  private: false,
  auto_init: false
});

const options = {
  hostname: 'api.github.com',
  path: '/user/repos',
  method: 'POST',
  headers: {
    'Authorization': `token ${GITHUB_TOKEN}`,
    'User-Agent': 'OpenClaw',
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

console.log(`Creating GitHub repo: ${REPO_NAME}...`);

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log(`Status: ${res.statusCode}`);
    if (res.statusCode === 201) {
      console.log('✅ Repository created successfully!');
      const result = JSON.parse(body);
      console.log(`URL: ${result.html_url}`);
      console.log(`Clone URL: ${result.clone_url}`);
    } else {
      console.log('Response:', body);
    }
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(data);
req.end();
