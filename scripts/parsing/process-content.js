const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

/**
 * @typedef {object} Frontmatter
 * @property {string} title
 * @property {number} weight
 * @property {string} date
 * @property {Array<string>} contributors
 * @property {Array<string>} [authors]
 * @property {boolean} draft
 */

// -------------------------------------------- PARSE FRONTMATTER --------------------------------------------

/**
 * Extracts the frontmatter and body from a Markdown file.
 * @param {string} text Raw Markdown file content.
 * @returns {{frontmatter: Frontmatter, body: string} | null} Parsed page or null if no frontmatter exists.
 */
function extractFrontmatter(text) {
    const match = text.match(/^\s*---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) return null;
    const frontmatter = yaml.load(match[1]);
    const body = text.slice(match[0].length);

    return { frontmatter, body };
}

/**
 * Serializes a frontmatter object into YAML format.
 * @param {Frontmatter} frontmatter Frontmatter object.
 * @returns {string} YAML frontmatter including delimiters.
 */
function serializeFrontmatter(frontmatter) {
    return (
        '---\n' +
        yaml.dump(frontmatter, {
            lineWidth: -1,
            quotingType: '"',
            forceQuotes: false
        }) +
        '---'
    );
}

// -------------------------------------------- PROCESS SPECIFIED CONTENT FOLDER --------------------------------------------

/**
 * Recursively processes a directory containing Markdown files.
 * For each file:
 * - extracts frontmatter
 * - applies transformation pipelines
 * - writes the modified content back
 * @param {string} dir Directory to process.
 * @param {Array<(frontmatter: Frontmatter) => Frontmatter>} [frontmatterTransforms]
 * Transformations applied to each file's frontmatter.
 * @param {Array<(body: string) => string>} [bodyTransforms]
 * Transformations applied to each file's body.
 * @param {string[]} filters File names to exclude.
 */
function processDir(dir, frontmatterTransforms, bodyTransforms, filters) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const filePath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            processDir(filePath, frontmatterTransforms, bodyTransforms, filters);
            continue;
        }

        if (!filePath.endsWith('.md') || filters.includes(entry.name)) continue;

        const text = fs.readFileSync(filePath, 'utf8');
        const page = extractFrontmatter(text);

        if (!page) continue;

        // Process frontmatter

        let newFrontmatter = page.frontmatter;

        for (const transform of frontmatterTransforms) {
            newFrontmatter = transform(newFrontmatter);
        }

        const newFrontmatterString = serializeFrontmatter(newFrontmatter);

        // Process body

        let newBody = page.body;

        for (const transform of bodyTransforms) {
            newBody = transform(newBody);
        }

        fs.writeFileSync(filePath, newFrontmatterString + newBody);

        console.debug(`Processed ${filePath}`);
    }
}

/* ---------- prebuild pipeline ---------- */

/**
 * Runs scripts on the frontmatter and body of all markdown files specified in `src`.
 *
 * If a destination directory is provided, the source directory is copied there before processing,
 * and scripts will run there instead of directly in `src`.
 * @param {string} src Source content directory.
 * @param {string} [dst] Destination directory where content will be copied.
 * @param {Array<(frontmatter: Frontmatter) => Frontmatter>} [frontmatterTransforms]
 * Transformations applied to each file's frontmatter.
 * @param {Array<(body: string) => string>} [bodyTransforms]
 * Transformations applied to each file's body.
 * @param {object} [options]
 * @param {boolean} [options.clean=false] Whether to remove dst before copying.
 * @param {string[]} [options.filters=[]] File names to exclude.
 */
function processContent(src, dst, frontmatterTransforms, bodyTransforms, options = {}) {
    if (dst === src) {
        throw new Error('Source and destination directories must be different.');
    }

    const { clean = false, filters = [] } = options;

    let targetDir = src;

    if (dst) {
        if (clean && dst !== src) {
            fs.rmSync(dst, { recursive: true, force: true });
        }

        if (!fs.existsSync(dst)) {
            fs.cpSync(src, dst, { recursive: true });
        }

        targetDir = dst;
    }

    processDir(targetDir, frontmatterTransforms, bodyTransforms, filters);

    console.log(`\n${targetDir} folder processed successfully!`);
}

module.exports = { processContent };
