/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/*.test.ts'],
  // report to Orangebeard only where a token is configured (the pipelines)
  reporters: process.env.ORANGEBEARD_TOKEN
    ? ['default', '@orangebeard-io/jest-listener']
    : ['default'],
};
