const fs = require('fs');
const { processContent } = require('./process-content.js');

// NOTE: THIS SCRIPT DOESN'T RUN AUTOMATICALLY AND SHOULD
// ONLY BE USED WHEN CHANGING URLS MASSIVELY

const metadata = fs.readFileSync('static/metadata.json', { encoding: 'utf8' });
const metadataJson = JSON.parse(metadata);
console.log(metadataJson);

const siteUrl = 'https://gdcreatorschool.com/';
const urlStart = siteUrl.length - 1;

/**
 * Adds the current URL to a guide's aliases
 * @param {object} frontmatter Guide frontmatter.
 * @returns {object} Mutated frontmatter.
 */
function appendAlias(frontmatter) {
    const fileMetadata = metadataJson[frontmatter.title];

    if (!fileMetadata) {
        console.warn(`No metadata for: ${frontmatter.title}`);
        return frontmatter;
    }

    const aliases = frontmatter.aliases ?? [];
    const filePath = fileMetadata.permalink.slice(urlStart);

    if (!aliases.includes(filePath)) {
        frontmatter.aliases = [...aliases, filePath];
    }

    return frontmatter;
}

const frontmatterTransforms = [appendAlias];
const bodyTransforms = [];

const CONTENT_SRC = 'content/docs';
const CONTENT_DST = 'content-test/docs';
const OPTIONS = {
    clean: false,
    filters: ['_index.md']
};

// MARK THIS AS TRUE WHILE TESTING NEW SCRIPTS
// ONLY MARK AS FALSE WHEN YOU ARE 100% SURE THE SCRIPT IS WORKING AS INTENDED
const USE_TEST = false;

if (USE_TEST) {
    processContent(CONTENT_SRC, CONTENT_DST, frontmatterTransforms, bodyTransforms, OPTIONS);
} else {
    processContent(CONTENT_SRC, undefined, frontmatterTransforms, bodyTransforms, OPTIONS);
}
