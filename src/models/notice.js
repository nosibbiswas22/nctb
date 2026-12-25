/**
 * Notice record. Maps one-to-one to a future database table.
 *
 * @typedef {Object} Notice
 * @property {string} url Detail page (unique)
 * @property {string} title Title
 * @property {string} date DD-MM-YYYY, Bangla digits
 * @property {string} type Category
 */
export const createNotice = (data) => ({ type: 'সাধারণ', ...data });
