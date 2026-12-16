const fs = require('fs');
fs.mkdirSync('www', { recursive: true });
let h = fs.readFileSync('index.html', 'utf8');
const cdn = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>';
if (!h.includes(cdn)) throw new Error('three.js tag not found in index.html');
h = h.replace(cdn, '<script src="three.min.js"></script>');
fs.writeFileSync('www/index.html', h);
fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
console.log('www ready');
