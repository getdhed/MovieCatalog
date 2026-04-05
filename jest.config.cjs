module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleFileExtensions: ['js', 'jsx'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(png|jpg|jpeg|gif|webp|svg)$': '<rootDir>/tests/__mocks__/fileMock.js',
  },
  collectCoverageFrom: [
    'src/utils/**/*.js',
    'src/components/features/GenreFilter.jsx',
    'src/components/features/MovieCard.jsx',
    'src/components/ui/RatingStars.jsx',
  ],
  coverageThreshold: {
    './src/utils/': {
      statements: 70,
      branches: 70,
      functions: 70,
      lines: 70,
    },
    './src/components/': {
      statements: 60,
      branches: 60,
      functions: 60,
      lines: 60,
    },
  },
}
