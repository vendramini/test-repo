const { getDefaultConfig } = require("expo/metro-config");

// const path = require('path')
//
// const projectRoot = __dirname
// const workspaceRoot = path.resolve(projectRoot, '../..')

module.exports = (() => {
    const config = getDefaultConfig(__dirname);

    const { transformer, resolver } = config;

    // config.watchFolders = [workspaceRoot];
    config.transformer = {
        ...transformer,
        babelTransformerPath: require.resolve("react-native-svg-transformer/expo"),
    };
    config.resolver = {
        ...resolver,
        assetExts: resolver.assetExts.filter((ext) => ext !== "svg"),
        sourceExts: [...resolver.sourceExts, "svg"],
    };
    // config.resolver.nodeModulesPaths = [
    //     path.resolve(projectRoot, 'node_modules'),
    //     path.resolve(workspaceRoot, 'node_modules'),
    // ];
    // config.resolver.disableHierarchicalLookup = true;

    return config;
})();