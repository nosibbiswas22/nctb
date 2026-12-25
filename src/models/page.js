/**
 * Page record. Maps one-to-one to a future database table.
 *
 * @typedef {Object} Page
 * @property {string} slug URL segment (unique)
 * @property {string} title Heading
 * @property {string} intro Subheading
 * @property {Object[]} content Element tree
 */
export const createPage = (data) => ({ intro: '', content: [], ...data });
