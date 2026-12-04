/* eslint-disable prefer-named-capture-group */
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (_env, argv) => {
  const dev = argv.mode === 'development';

  return {
    entry: './test/index.ts',
    devtool: dev ? 'source-map' : 'none',
    mode: argv.mode ?? 'development',
    experiments: { css: true },
    module: {
      rules: [
        {
          test: /\.(js|ts)$/,
          exclude: /(node_modules|bower_components)/,
          loader: 'babel-loader'
        }
      ]
    },
    resolve: { extensions: ['*', '.js', '.ts'] },
    output: {
      path: path.resolve(__dirname, 'dist2/'),
      filename: 'bundle.js'
    },
    devServer: {
      port: 3000,
    },
    plugins: [new HtmlWebpackPlugin({ template: './test/index.html' })]
  };
};
