const { getDefaultConfig } = require('expo/metro-config');
const { withSkia } = require('@shopify/react-native-skia/dist/native/metro/index');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = withSkia(config);