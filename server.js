const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Generate self-signed certificate if it doesn't exist
const certPath = path.join(__dirname, 'cert.pem');
const keyPath = path.join(__dirname, 'key.pem');

if (!fs.existsSync(certPath) || !fs.existsSync(keyPath)) {
  console.log('Generating self-signed certificate...');
  try {
    execSync(`openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/CN=localhost"`, {
      stdio: 'inherit',
      cwd: __dirname
    });
  } catch (error) {
    console.error('Failed to generate certificate. Make sure OpenSSL is installed.');
    console.error('You can install it with: brew install openssl');
    process.exit(1);
  }
}

const options = {
  key: fs.readFileSync(keyPath),
  cert: fs.readFileSync(certPath)
};

const express = require('express');
const app = express();

app.use(express.static(__dirname));

const PORT = 3000;

https.createServer(options, app).listen(PORT, () => {
  console.log(`HTTPS server running at https://localhost:${PORT}`);
  console.log('Note: You may need to accept the self-signed certificate warning in your browser.');
});
