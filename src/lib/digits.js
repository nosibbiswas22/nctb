export const toBanglaDigits = (value) => String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
export const enDigits = (value) => value.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
export const formatDigits = (value, locale) => (locale === 'bn' ? toBanglaDigits(value) : String(value));
