import fs from 'node:fs';
const journeys=JSON.parse(fs.readFileSync('src/journeys.json','utf8'));
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
for(const file of ['index.html','style.css'])fs.copyFileSync('src/'+file,'dist/'+file);
fs.writeFileSync('dist/app.js','const JOURNEYS='+JSON.stringify(journeys)+';\n'+fs.readFileSync('src/app.js','utf8'));
fs.cpSync('assets','dist/assets',{recursive:true});
console.log('Built independent static website.');
