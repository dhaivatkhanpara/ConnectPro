module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@assets': './src/assets',
          '@constants': './src/constants',
          '@components': './src/components',
          '@data': './src/data',
          '@types': './src/types',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
};