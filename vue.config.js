const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: process.env.VUE_APP_PORT,
  },
  pluginOptions: {
    electronBuilder: {
      preload: 'preload.js',
    },
  },
  publicPath: process.env.IS_ELECTRON ? './' : '/',
});
