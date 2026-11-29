'use strict';

/** @type {import('typedoc').TypeDocOptions} */
module.exports = {
  entryPoints: ['pkg/unicode-trie', 'pkg/unicode-trie-runtime'],
  name: '@cto.af/unicode-trie',
  entryPointStrategy: 'packages',
  includeVersion: true,
};
