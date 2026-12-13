const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/api' || req.url === '/api/message') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Hello from Raw Node.js Backend!' }));
  } else if (req.url === '/api/info') {
    res.writeHead(200);
    res.end(JSON.stringify({ info: 'React is communicating with Node.js' }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(5000, () => {
  console.log('Backend server running on http://localhost:5000');
});
