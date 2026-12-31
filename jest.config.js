/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  transform: {
    "^.+\\.tsx?$": ["ts-jest", {}],
  },
  moduleNameMapper: {
    "^@buffered-event-emitter$": "<rootDir>/src"
    // "^@buffered-event-emitter$": "<rootDir>/lib/bundle.umd.js" // uncomment this to test different builds using moduleMapper
  }
};
