const { execSync } = require('child_process');
const fs = require('fs');

const metadataDir = 'static/metadata';
const metadataCsvDir = metadataDir + '.csv';
const metadataJsonDir = metadataDir + '.json';

execSync(`hugo list published --environment production > ${metadataCsvDir}`);

// Build json file

const metadataCsv = fs.readFileSync(metadataCsvDir, { encoding: 'utf8' });
const lines = metadataCsv.trim().split(/\r?\n/);
const contents = lines.slice(1);

const headers = lines[0].split(',');
const headerSkips = ['slug', 'expiryDate', 'publishDate', 'draft', 'kind', 'section'];

const metadataJson = {};
const titleIndex = headers.indexOf('title');

for (const line of contents) {
    const fileMetadata = line.split(',');

    const fileTitle = fileMetadata[titleIndex];
    const metadata = {};

    headers.forEach((header, index) => {
        if (!headerSkips.includes(header)) {
            metadata[header] = fileMetadata[index];
        }
    });

    metadataJson[fileTitle] = metadata;
}

fs.writeFileSync(metadataJsonDir, JSON.stringify(metadataJson, null, 2));
