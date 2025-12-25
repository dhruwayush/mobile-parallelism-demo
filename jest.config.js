/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect', '<rootDir>/jest.setup.ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1'
  },
  transformIgnorePatterns: [
    'node_modules/(?!(expo|@expo|expo-router|react-native|react-native-.*|@react-native/.*|@react-navigation/.*)/)'
  ],
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/', '/dist/']
};