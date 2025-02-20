const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

const customConfig = {
    watchFolders: [], // Add additional watch folders if needed
    resolver: {
        blacklistRE: /node_modules\/.*\/node_modules\/.*/, // Example: blacklist nested node_modules
    },
};

module.exports = mergeConfig(defaultConfig, customConfig);
