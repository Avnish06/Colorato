const fs = require('fs');
const path = require('path');
const d = 'c:/Users/Lenovo/Downloads/Hatbaliya/techco';
const allFiles = [];
function getF(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = path.join(dir, f);
    if(fs.statSync(p).isDirectory()) getF(p);
    else if(p.endsWith('.js') || p.endsWith('.jsx')) allFiles.push(p);
  });
}
getF(path.join(d, 'src'));
console.log('Checking ' + allFiles.length + ' files');
allFiles.forEach(js => {
  const c = fs.readFileSync(js, 'utf8');
  const regex = /<img[^>]+src=(['"])(?!\{[^\}]+})([^'"]+\.(?:png|jpg|jpeg|webp|svg))\1/gi;
  let match;
  while ((match = regex.exec(c)) !== null) {
    if(match[2].startsWith('/')) continue; // absolute paths are fine usually or checked differently
    const ip = path.resolve(path.dirname(js), match[2]);
    if(!fs.existsSync(ip)) {
      console.log('MISSING TAG: ' + match[2] + ' (in ' + js + ')');
    }
  }
});
