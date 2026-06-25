import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const directoryPath = path.join(process.cwd(), 'public', 'images');

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    return console.log('Unable to scan directory: ' + err);
  } 

  files.forEach((file) => {
    if (path.extname(file).toLowerCase() === '.png') {
      const filePath = path.join(directoryPath, file);
      const webpPath = path.join(directoryPath, `${path.basename(file, '.png')}.webp`);

      sharp(filePath)
        .webp({ quality: 80 })
        .toFile(webpPath)
        .then(() => {
          console.log(`Converted ${file} to WebP`);
          fs.unlinkSync(filePath); // Delete original PNG
        })
        .catch((err) => {
          console.error(`Error converting ${file}:`, err);
        });
    }
  });
});
