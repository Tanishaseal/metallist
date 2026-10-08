const fs = require('fs');

// Read data.js
const dataJs = fs.readFileSync('d:/Projects/cafe/metallist/js/data.js', 'utf8');

// We need to extract the METALLIST_DATA object.
// We can just append `module.exports = METALLIST_DATA;` to it and evaluate it.
const scriptToEval = dataJs.replace('const METALLIST_DATA = {', 'const METALLIST_DATA = {') + '\nmodule.exports = METALLIST_DATA;';

try {
  // Create a temporary module to evaluate the data
  fs.writeFileSync('temp_data.js', scriptToEval);
  const data = require('./temp_data.js');
  
  if (data && data.projects) {
    let csvContent = 'Client Name,Project Description,City,State\n';
    
    data.projects.forEach(p => {
      // Escape quotes
      const client = (p.client || '').replace(/"/g, '""');
      const desc = (p.description || '').replace(/"/g, '""');
      const city = (p.city || '').replace(/"/g, '""');
      const state = (p.state || '').replace(/"/g, '""');
      
      csvContent += `"${client}","${desc}","${city}","${state}"\n`;
    });
    
    // Save to the artifacts directory
    const outputDir = 'C:/Users/TANISHA/.gemini/antigravity-ide/brain/da71c4a2-27f5-49da-a865-0cd8b122e730';
    const outputPath = outputDir + '/metalist_projects.csv';
    fs.writeFileSync(outputPath, csvContent);
    console.log('CSV created at: ' + outputPath);
  } else {
    console.log('No projects array found in METALLIST_DATA.');
  }
} catch (e) {
  console.error('Error evaluating data:', e);
}
