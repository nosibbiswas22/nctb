/**
 * Officer record. Maps one-to-one to a future database table.
 *
 * @typedef {Object} Officer
 * @property {string} name Full name
 * @property {string} title Designation
 * @property {string} wing Department
 * @property {string} mobile Phone
 * @property {string} intercom Extension
 * @property {string} room Room number
 * @property {string} email Part before @nctb.gov.bd
 * @property {string} photo Image URL
 */
export const createOfficer = (data) => ({ mobile: '', intercom: '', room: '', email: '', photo: '', ...data });
