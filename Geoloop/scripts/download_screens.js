const fs = require('fs');
const https = require('https');
const path = require('path');

const outputFilePath = 'C:/Users/agarw/.gemini/antigravity/brain/7d9fe4c4-89b7-409d-94bc-5a1a949c9da7/.system_generated/steps/17/output.txt';

async function downloadHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  const fileContent = fs.readFileSync(outputFilePath, 'utf-8');
  const json = JSON.parse(fileContent);
  
  const screens = json.screens;
  const screensData = {};
  
  for (const screen of screens) {
    const title = screen.title;
    let baseName = title.replace(' (Dark Mode)', '').replace(' (Dark)', '').trim();
    const isDark = title.includes('Dark');
    
    console.log(`Downloading ${title}...`);
    const html = await downloadHtml(screen.htmlCode.downloadUrl);
    
    // Normalize names to valid JS variable names
    baseName = baseName.replace(/\s+/g, '');
    
    if (!screensData[baseName]) {
      screensData[baseName] = {};
    }
    
    if (isDark) {
      screensData[baseName].dark = html;
    } else {
      screensData[baseName].light = html;
    }
  }
  
  const srcDir = path.join(__dirname, '../src/assets');
  if (!fs.existsSync(srcDir)) {
    fs.mkdirSync(srcDir, { recursive: true });
  }
  
  let jsContent = 'export const screens = {\n';
  for (const [name, themeData] of Object.entries(screensData)) {
    jsContent += `  ${name}: {\n`;
    if (themeData.light) {
      jsContent += `    light: \`${themeData.light.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`,\n`;
    }
    if (themeData.dark) {
      jsContent += `    dark: \`${themeData.dark.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`,\n`;
    }
    jsContent += `  },\n`;
  }
  jsContent += '};\n';
  
  fs.writeFileSync(path.join(srcDir, 'screens.js'), jsContent);
  console.log('Successfully created screens.js');
}

main().catch(console.error);
