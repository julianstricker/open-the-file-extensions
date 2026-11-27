'use strict'

const extensions = require('./data/file-extensions.json')
const byExt = new Map(extensions.map((entry) => [entry.ext, entry]))

/**
 * Looks up an extension; accepts ".7z", "7z" or "7Z".
 * @param {string} ext
 * @returns {import('./index').FileExtension | undefined}
 */
function lookup(ext) {
  return byExt.get(String(ext).trim().replace(/^\./, '').toLowerCase())
}

module.exports = { extensions, lookup }
