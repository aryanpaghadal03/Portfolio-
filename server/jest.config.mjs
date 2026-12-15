export default {
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.tsx?$': './jest.transformer.mjs',
  },
  testMatch: ['**/__tests__/**/*.test.ts'],
  testTimeout: 60000,
};
