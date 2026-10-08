const fs = require('fs');
const path = require('path');

// Read the environment variable (e.g. from Vercel)
// Default to true. If explicitly set to 'false', the website will redirect to under construction.
const isActive = process.env.IS_WEBSITE_ACTIVE !== 'false';

// Generate the JS config content
const content = `window.ENV_CONFIG = { IS_WEBSITE_ACTIVE: ${isActive} };\n`;

// Ensure js directory exists
const jsDir = path.join(__dirname, 'js');
if (!fs.existsSync(jsDir)) {
  fs.mkdirSync(jsDir);
}

// Write the file
fs.writeFileSync(path.join(jsDir, 'env-config.js'), content);

console.log('Environment configuration generated: IS_WEBSITE_ACTIVE =', isActive);
