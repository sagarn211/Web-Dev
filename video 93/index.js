// You have to write a Node.js program to clear clutter inside of a directory and organize the contents of that directory into different folders

// for example, these files become:

// 1. name.jpg
// 2. name.png
// 3. this.pdf 
// 4. harry.zip
// 5. Rohan.zip
// 6. cat.jpg 
// 7. harry.pdf

// this: 
// jpg/name.jpg, jpg/cat.jpg 
// png/name.png 
// pdf/this.pdf pdf/harry.pdf
// zip/harry.zip zip/Rohan.zip

// You have to write a Node.js program to clear clutter inside of a directory and organize the contents of that directory into different folders

// for example, these files become:

// 1. name.jpg
// 2. name.png
// 3. this.pdf 
// 4. harry.zip
// 5. Rohan.zip
// 6. cat.jpg 
// 7. harry.pdf

// this: 
// jpg/name.jpg, jpg/cat.jpg 
// png/name.png 
// pdf/this.pdf pdf/harry.pdf
// zip/harry.zip zip/Rohan.zip
import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';

const basePath = "C:\\Users\\Public\\Downloads\\web dev\\video 93";

async function organizeFiles() {
  let files = await fs.readdir(basePath);

  for (const item of files) {
    // Skip directories
    const itemPath = path.join(basePath, item);
    if ((await fs.lstat(itemPath)).isDirectory()) continue;

    let parts = item.split('.');
    if (parts.length < 2) continue; // Skip files without extension

    let ext = parts[parts.length - 1];
    if (ext === "js" || ext === "json") continue;

    const extDir = path.join(basePath, ext);

    if (!fsSync.existsSync(extDir)) {
      await fs.mkdir(extDir, { recursive: true });
    }

    await fs.rename(itemPath, path.join(extDir, item));
  }
}

organizeFiles().catch(console.error);
