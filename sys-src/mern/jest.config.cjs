module.exports = {
  testEnvironment: "node",
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
  },
  moduleFileExtensions: ['js', 'jsx', "mjs"],
  //testEnvironment: 'jest-environment-jsdom',
  //moduleNameMapper: {
  //  '\\.css$': '<rootDir>/jest.mock.cjs',
  //},
};

