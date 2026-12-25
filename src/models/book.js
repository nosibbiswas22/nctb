/**
 * Book record. Maps one-to-one to a future database table.
 *
 * @typedef {Object} Book
 * @property {string} id Google Drive file ID (primary key)
 * @property {string} name Title
 * @property {number} cls 0 pre-primary, 1-8, 9 (9-10), 11 (11-12)
 * @property {string} list Class list group
 * @property {string[]} versions "bn", "en"
 * @property {string} level general, ebtedayi, dakhil, vocational
 * @property {number} year Academic year
 * @property {string} tribe Ethnic group, or empty
 */
export const createBook = (data) => ({ versions: ['bn'], level: 'general', year: 2026, tribe: '', ...data });
