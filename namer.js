// generate-index.js
const fs = require('fs');
const path = require('path');

const songsRoot = path.join(process.cwd(), 'src', 'Songs');

if (!fs.existsSync(songsRoot)) {
  console.error('src/Songs folder not found. Run this script from project root.');
  process.exit(1);
}

const albums = fs.readdirSync(songsRoot).filter(name => {
  const p = path.join(songsRoot, name);
  return fs.statSync(p).isDirectory();
});

if (!albums.length) {
  console.log('No album folders found under src/Songs/');
  process.exit(0);
}

albums.forEach(album => {
  const albumPath = path.join(songsRoot, album);
  const files = fs.readdirSync(albumPath);

  // collect mp3s (keep original names and order as returned by fs)
  const tracks = files.filter(f => f.toLowerCase().endsWith('.mp3'));

  // try to detect cover file
  const coverCandidates = ['cover.jpg', 'cover.png', 'folder.jpg', 'cover.jpeg'];
  const cover = coverCandidates.find(c => files.includes(c)) || null;

  const index = {
    title: album,
    artist: "",
    cover: cover,
    tracks: tracks
  };

  const outPath = path.join(albumPath, 'index.json');
  fs.writeFileSync(outPath, JSON.stringify(index, null, 2), 'utf8');
  console.log('Wrote', outPath);
});

console.log('Done — created index.json for', albums.length, 'albums.');
