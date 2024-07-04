module.exports = {
  testEnvironment: "node",
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
    '^.+\\.mjs$': 'babel-jest',
    '^.+\\.js$': 'babel-jest'

  },
  moduleFileExtensions: ['js', 'jsx', "mjs"],
  testMatch: ['**/__tests__/*.js', '**/?(*.)+(spec|test).[tj]s?(x)'],
};