// build_db.js
const fs = require('fs');
const path = require('path');

const musicDir = path.join(__dirname, 'music');
const dbPath = path.join(__dirname, 'playlist.json');

// Read directory and filter for audio files
const files = fs.readdirSync(musicDir).filter(file => {
    return file.endsWith('.mp3') || file.endsWith('.wav') || file.endsWith('.m4a');
});

// Write to JSON
fs.writeFileSync(dbPath, JSON.stringify(files, null, 2));
console.log(`[SYS_SUCCESS] Database rebuilt. Found ${files.length} audio logs.`);