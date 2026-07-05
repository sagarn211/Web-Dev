const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('c:\\D drive\\web-dev\\EventBuddy\\EventBuddyApp\\src', function(filePath) {
  if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let newContent = content.replace(/import\s+\{([^}]+)\}\s+from\s+["']@expo\/vector-icons["'];?/g, (match, imports) => {
      let icons = imports.split(',').map(i => i.trim()).filter(i => i.length > 0);
      return icons.map(icon => `import ${icon} from "react-native-vector-icons/${icon}";`).join('\n');
    });
    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log('Updated', filePath);
    }
  }
});
