const fs = require('fs');

let content = fs.readFileSync('src/data/accommodationsData.js', 'utf8');
const startIdx = content.indexOf('{ id: 102');
const endIdx = content.indexOf('];\n\n// 🔥 FINAL ENRICHMENT');

let dataContent = fs.readFileSync('scratch/enrichedHotelsData.js', 'utf8');
// remove "export const enrichedGeneratedHotels = " and ";\n"
dataContent = dataContent.replace('export const enrichedGeneratedHotels = ', '').replace(/;\n$/, '');
const generatedData = JSON.parse(dataContent);

let generatedString = generatedData.map(obj => JSON.stringify(obj, null, 2)).join(',\n  ');

let newContent = content.substring(0, startIdx) + generatedString + '\n' + content.substring(endIdx);

fs.writeFileSync('src/data/accommodationsData.js', newContent);
console.log("Successfully patched accommodationsData.js!");
