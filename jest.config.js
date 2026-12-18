const path = require('path');
const stripesJestConfig = require('@folio/jest-config-stripes');

const config = stripesJestConfig.config || stripesJestConfig;

module.exports = {
  ...config,
  setupFiles: [
    ...config.setupFiles,
    path.join(__dirname, './test/jest/jest.setup.js'),
  ],
};
