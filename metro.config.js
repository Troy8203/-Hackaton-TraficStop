const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const { withMonicon } = require("@monicon/metro");

let config = getDefaultConfig(__dirname);

config = withUniwindConfig(config, {
  cssEntryFile: "./src/global.css",
});
config = withMonicon(config);

module.exports = config;