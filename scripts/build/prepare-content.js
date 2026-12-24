const { processContent } = require('../parsing/process-content.js');
const rewriteContributors = require('../parsing/_contributors.js');

/**
 * List of transformations applied to frontmatter objects.
 * Each function receives a frontmatter object and returns the modified frontmatter.
 * @type {Array<(frontmatter: Frontmatter) => Frontmatter>}
 */
const frontmatterTransforms = [rewriteContributors];

/**
 * List of transformations applied to Markdown bodies.
 * Each function receives the body and returns the modified body.
 * @type {Array<(body: string) => string>}
 */
const bodyTransforms = [];

const CONTENT_SRC = 'content';
const CONTENT_DST = 'content-test';
const TEST_OPTIONS = {
    clean: false
};

// MARK THIS AS TRUE WHILE TESTING NEW SCRIPTS
// ONLY MARK AS FALSE WHEN YOU ARE 100% SURE THE SCRIPT IS WORKING AS INTENDED
const USE_TEST = false;

if (USE_TEST) {
    processContent(CONTENT_SRC, CONTENT_DST, frontmatterTransforms, bodyTransforms, TEST_OPTIONS);
} else {
    processContent(CONTENT_SRC, undefined, frontmatterTransforms, bodyTransforms);
}
