const ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

/**
 * Escape a value for an HTML string that is written to the DOM without
 * React, such as a chart tooltip. `null` and `undefined` become ''.
 */
export const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPE_MAP[c]);
